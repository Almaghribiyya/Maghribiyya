import id from './content/id.json'
import story from './content/story.json'
import radio from './content/radio.json'
import { Sound } from './audio'
import { dispatch, canAnswer, witnesses, type Action, type Journey } from './core/journey'
import type { Prefs, Slot } from './core/save'
import save from './content/save.json'
import { exportRun, settings } from './save-menu'
import { finale, keys, phase, type Decision } from './core/rules'
import endingText from './content/finale.json'
import { finalReceipt } from './receipt'
import { StorageService } from './storage'
import { button, element, Panel, waybill } from './ui'
import { door, ids, type Place } from './world/map'
import { character, people, snapshot, type Person } from './world/pixels'
import { proofArt } from './world/props'
import { placeName, WorldView } from './world/view'

type Tab = keyof typeof id.book.tabs
const phaseIndex = { sore: 0, senja: 1, malam: 2 }
const witnessesSet = new Set<Person>(witnesses)

export class Game {
  readonly node = element('main', undefined, 'game')
  readonly status = element('p', undefined, 'travel-status')
  readonly world: WorldView
  readonly clock = element('time')
  private readonly book: HTMLButtonElement
  private run: Journey
  private feedback = ''
  private channel = 0
  private prefs: Prefs
  private conflicted = false
  private speechTimer = 0
  private revealSpeech?: () => void
  private titleTimer = 0
  private wasHidden = false
  private readonly sound = new Sound()
  private readonly baseTitle = document.title
  private readonly lifecycle = new AbortController()
  private readonly minimum = matchMedia('(prefers-reduced-motion: reduce)').matches
  private sceneTrigger?: HTMLElement
  private activeSince = document.hidden ? undefined : performance.now()
  private priorVisits: number

  constructor(
    run: Journey,
    readonly panel: Panel,
    private readonly storage: StorageService,
    private readonly slot: Slot,
    private readonly restart: () => void,
  ) {
    this.priorVisits = storage.history().count
    this.run = run
    this.prefs = storage.prefs()
    this.sound.volume(this.prefs.music, this.prefs.effects)
    if (this.prefs.audio && !run.decision) void this.sound.enable()
    window.addEventListener('pagehide', () => this.flush(), { signal: this.lifecycle.signal })
    this.panel.dialog.addEventListener(
      'click',
      (event) => {
        const target = event.target
        if (!this.revealSpeech || (target instanceof Element && target.closest('.close'))) return
        event.stopImmediatePropagation()
        event.preventDefault()
        this.revealSpeech()
      },
      { signal: this.lifecycle.signal, capture: true },
    )
    this.book = button(id.book.name, () => this.openBook('kiriman', this.book))
    const map = button(id.book.tabs.denah, () => this.openBook('denah', map))
    const controls = element('nav', undefined, 'game-controls')
    const settings = button(id.world.settings, () => this.openSettings(settings))
    controls.append(this.book, map, settings)
    if (run.decision) controls.append(button(endingText.view, () => this.openFinalReceipt()))
    document.addEventListener('visibilitychange', () => this.onVisibility(), {
      signal: this.lifecycle.signal,
    })
    const bar = element('div', undefined, 'game-bar')
    bar.append(element('span', id.opening.brand), this.clock, controls)
    this.status.setAttribute('role', 'status')
    this.world = new WorldView(
      this.worldOptions(),
      (place, trigger) => {
        this.sceneTrigger = trigger
        if (this.run.decision) return this.openFinalReceipt()
        this.act({ type: 'arrive', place })
        this.feedback = ''
        this.showScene()
      },
      (place, riding) => {
        this.status.textContent =
          (riding ? id.world.ride : id.world.walk) + ' ' + placeName(place, this.phase)
      },
    )
    this.node.append(bar, this.status, this.world.node)
    this.updateWorld()
  }

  restore() {
    if (this.run.decision) this.openFinalReceipt()
    else if (this.run.place !== 'pos' || this.run.step > 0) this.showScene()
  }
  flush() {
    this.updateActiveTime()
    if (!this.storage.write(this.slot, this.run)) this.conflicted = true
  }

  private get phase() {
    return phase(this.run.step)
  }
  private get index() {
    return phaseIndex[this.phase]
  }
  private worldOptions() {
    const slot = this.index
    const population = people
      .filter((person) => person !== 'nisa' || this.run.step >= 3)
      .map((person, i) => {
        const location = story.cast[person].places[slot]!
        const point =
          location === 'lapangan'
            ? { x: 23, y: 13 }
            : location === 'jembatan'
              ? { x: 25, y: 14 }
              : door(location as Place)
        return { person, point: { x: point.x + (i % 2 ? 1.15 : -1.15), y: point.y + 0.55 } }
      })
    const goal =
      this.run.step === 0
        ? 'warung'
        : this.run.step === 2 || this.run.step === 3
          ? 'studio'
          : this.run.step >= 4
            ? 'tua'
            : undefined
    return {
      phase: this.phase,
      avatar: this.run.avatar,
      place: this.run.place,
      minimum: this.minimum || this.prefs.minimum,
      light: this.prefs.light,
      people: population,
      goal,
    } satisfies ConstructorParameters<typeof WorldView>[0]
  }
  private updateWorld() {
    this.sound.phase(this.phase)
    const time = story.clock[this.phase]
    this.clock.textContent = time
    this.clock.dateTime = '2003-11-07T' + time.replace('.', ':')
    this.status.textContent =
      (this.conflicted ? save.conflict : this.storage.ephemeral ? save.memory : '') +
      ' ' +
      story.goals[this.run.step]!
    this.world.update(this.worldOptions())
  }
  private act(action: Action) {
    const old = this.phase
    this.updateActiveTime()
    this.run = dispatch(this.run, action)
    if (!this.storage.write(this.slot, this.run)) this.conflicted = true
    if (old !== this.phase && this.panel.dialog.open) {
      this.panel.dialog.addEventListener('close', () => this.updateWorld(), { once: true })
      return
    }
    this.updateWorld()
  }
  private showScene() {
    const place = this.run.place
    const title = placeName(place, this.phase)
    const desc =
      place === 'tua' && this.phase !== 'malam' ? story.locations.empty : story.locations[place]
    const nodes: Node[] = [element('p', desc)]
    for (const person of people) {
      const location = story.cast[person].places[this.index]
      if (
        location === place ||
        (location === 'lapangan' && place === 'biru') ||
        (location === 'jembatan' && place === 'bengkel')
      ) {
        const name =
          person === 'nisa' && this.run.step < 3 ? 'penyiar di balik kaca' : story.cast[person].name
        nodes.push(button(story.ui.talk + ' ' + name, () => this.talk(person)))
      }
    }
    if (place === 'warung' && !this.run.firstReply) nodes.push(element('p', story.replies.required))
    if (place === 'foto' && this.run.step >= 2)
      nodes.push(button(story.photo.title, () => this.showPhoto()))
    if (place === 'studio' && this.run.step >= 2) {
      nodes.push(button(radio.title, () => this.showRadio()))
      if (this.run.step >= 3) nodes.push(button(radio.cassette, () => this.showTape()))
    }
    if (place === 'tua' && this.run.step === 5)
      nodes.push(button(endingText.title, () => this.showFinale(), 'primary'))
    if (place === 'tua' && this.run.step >= 4)
      nodes.push(
        button(id.book.compare, () => this.openBook('denah', undefined, () => this.showScene())),
      )
    if (this.feedback) nodes.push(element('p', this.feedback, 'story-feedback'))
    if (canAnswer(this.run)) {
      const puzzle = story.puzzles[this.run.step]
      if (puzzle && this.run.step !== 2)
        nodes.push(button(puzzle.question, () => this.showPuzzle()))
    }
    this.panel.show(title, nodes, this.sceneTrigger, 'scene')
  }
  private talk(person: Person) {
    const cast = story.cast[person],
      key = person + ':' + this.phase
    const repeated = this.run.visits.includes(key)
    this.act({ type: 'talk', person, phase: this.phase })
    const personName = person === 'nisa' && this.run.step < 3 ? 'Penyiar di balik kaca' : cast.name
    const portrait = element('canvas', undefined, 'portrait')
    portrait.width = 64
    portrait.height = 64
    portrait.setAttribute('aria-hidden', 'true')
    const c = portrait.getContext('2d')!
    c.fillStyle = '#29494a'
    c.fillRect(0, 0, 64, 64)
    c.scale(2, 2)
    character(c, 16, 28, person)
    const line =
      this.run.step === 1 && witnessesSet.has(person)
        ? story.interviews[person as keyof typeof story.interviews]
        : (repeated ? cast.again : cast.lines)[this.index]!
    const nodes: Node[] = [portrait, this.speech(line)]
    if (person === 'yati' && this.priorVisits)
      nodes.unshift(element('p', endingText.memories[Math.min(1, this.priorVisits - 1)]!))
    if (person === 'nisa' && this.run.step === 5)
      nodes.push(button(endingText.title, () => this.showFinale(), 'primary'))
    if (person === 'yati') {
      if (this.run.firstReply === null) {
        for (const reply of ['dengar', 'buru'] as const)
          nodes.push(
            button(story.replies[reply], () => {
              this.act({ type: 'reply', reply })
              this.panel.show(
                cast.name,
                [
                  portrait,
                  element(
                    'p',
                    reply === 'dengar' ? story.replies.answerDengar : story.replies.answerBuru,
                  ),
                  button(story.ui.continue, () => this.showScene(), 'primary'),
                ],
                this.sceneTrigger,
                'scene',
              )
            }),
          )
      } else if (this.run.reply === 'buru') {
        nodes.push(
          button(story.replies.revise, () => {
            this.act({ type: 'reply', reply: 'dengar' })
            this.panel.show(
              cast.name,
              [
                portrait,
                element('p', story.replies.answerDengar),
                button(story.ui.continue, () => this.showScene(), 'primary'),
              ],
              this.sceneTrigger,
              'scene',
            )
          }),
        )
      }
    }
    nodes.push(button(story.ui.return, () => this.showScene()))
    this.panel.show(personName, nodes, this.sceneTrigger, 'scene')
  }
  private speech(text: string) {
    this.revealSpeech?.()
    if (this.minimum || this.prefs.minimum || this.prefs.text === 'instant')
      return element('p', text)
    const speech = element('p')
    const visible = element('span')
    visible.setAttribute('aria-hidden', 'true')
    speech.append(element('span', text, 'sr'), visible)
    const letters = Array.from(text)
    let i = 0
    this.revealSpeech = () => {
      window.clearInterval(this.speechTimer)
      visible.textContent = text
      this.revealSpeech = undefined
    }
    this.speechTimer = window.setInterval(
      () => {
        if (!speech.isConnected || !this.panel.dialog.open || i >= letters.length) {
          this.revealSpeech?.()
          return
        }
        visible.textContent = (visible.textContent ?? '') + letters[i++]
      },
      this.prefs.text === 'slow' ? 44 : 22,
    )
    return speech
  }
  private showPhoto(flip = this.run.photo) {
    const nodes: Node[] = [proofArt(flip ? 'photo-back' : 'photo'), element('p', story.photo.front)]
    if (flip) nodes.push(element('p', story.photo.text, 'story-feedback'))
    else
      nodes.push(
        button(story.photo.flip, () => {
          this.act({ type: 'recover', proof: 'photo' })
          this.showPhoto(true)
        }),
      )
    nodes.push(button(story.ui.return, () => this.showScene()))
    this.panel.show(story.photo.title, nodes, this.sceneTrigger, 'scene')
  }
  private showPuzzle(selected?: string, hints = 0) {
    const step = this.run.step,
      puzzle = story.puzzles[step]
    if (!puzzle || !canAnswer(this.run)) return
    const failures = this.run.errorsByPuzzle[step] ?? 0
    const nodes: Node[] = []
    if (this.feedback) nodes.push(element('p', this.feedback, 'story-feedback'))
    for (const [value, label] of puzzle.options) {
      const option = button(label!, () => this.showPuzzle(value, hints))
      option.setAttribute('aria-pressed', String(selected === value))
      nodes.push(option)
    }
    if (step === 3) nodes.unshift(...this.tapeDetails())
    if (step === 4) nodes.unshift(...this.maps())
    this.addHints(
      nodes,
      hints,
      failures,
      (next) => this.showPuzzle(selected, next),
      () => this.showPuzzle(keys[step], 2),
    )
    if (selected) nodes.push(button(story.ui.confirm, () => this.submit(step, selected), 'primary'))
    nodes.push(
      button(story.ui.check, () =>
        this.openBook('petunjuk', undefined, () => this.showPuzzle(selected, hints)),
      ),
    )
    nodes.push(button(story.ui.return, () => this.showScene()))
    this.panel.show(puzzle.question, nodes, this.sceneTrigger, 'scene')
  }
  private submit(step: number, value: string) {
    const puzzle = story.puzzles[step]!
    this.act({ type: 'answer', puzzle: step, value })
    if (this.run.step === step) {
      this.feedback = puzzle.wrong
      if (step === 2) this.showRadio()
      else this.showPuzzle()
      return
    }
    this.feedback = ''
    const proof = story.proofs[step]!
    const extra: Node[] =
      step === 2
        ? [
            element('p', this.run.firstReply === 'buru' ? radio.warningBuru : radio.warningDengar),
            element('p', radio.nisa),
          ]
        : []
    const art = ['key', 'flyer', 'tape', 'note', 'plate'] as const
    this.panel.show(
      proof.title,
      [
        proofArt(art[step]!),
        element('p', puzzle.right),
        ...extra,
        element('p', this.fill(proof.text), 'story-feedback'),
        element('p', story.ui.obtained),
        button(story.ui.continue, () => this.panel.dialog.close(), 'primary'),
      ],
      this.sceneTrigger,
      'scene',
    )
  }

  private showFinale() {
    const evidence = element('ul')
    for (const proof of story.proofs) evidence.append(element('li', proof.title))
    if (this.run.photo) evidence.append(element('li', story.photo.title))
    if (this.run.sideB) evidence.append(element('li', radio.sideTitle))
    const nodes: Node[] = [
      element('p', story.cast.nisa.lines[2]),
      element('h3', endingText.reviewHeading),
      evidence,
    ]
    for (const key of Object.keys(endingText.decisions) as Decision[]) {
      nodes.push(button(endingText.decisions[key], () => this.confirmFinale(key)))
    }
    nodes.push(
      button(endingText.review, () => this.openBook('denah', undefined, () => this.showFinale())),
    )
    this.panel.show(endingText.title, nodes, this.sceneTrigger, 'scene')
  }
  private confirmFinale(decision: Decision) {
    this.panel.show(
      endingText.confirm,
      [
        element('p', endingText.decisions[decision]),
        button(
          endingText.confirm,
          () => {
            this.act({ type: 'finish', decision })
            if (!this.run.decision) return
            const ending = finale(this.run, this.run.decision)
            this.storage.complete(this.run.id, ending)
            this.activeSince = undefined
            this.resetTitle()
            this.sound.mute()
            const controls = this.node.querySelector('.game-controls')
            controls?.append(button(endingText.view, () => this.openFinalReceipt()))
            this.openFinalReceipt()
          },
          'primary',
        ),
        button(endingText.back, () => this.showFinale()),
      ],
      this.sceneTrigger,
      'scene',
    )
  }
  openFinalReceipt() {
    if (!this.run.decision) return
    const ending = finale(this.run, this.run.decision)
    this.panel.show(
      endingText.endings[ending].title,
      finalReceipt(this.run, this.restart),
      this.sceneTrigger,
      'receipt',
    )
  }
  private updateActiveTime() {
    if (this.activeSince === undefined || this.run.decision) return
    const now = performance.now()
    this.run = { ...this.run, activeMs: this.run.activeMs + Math.floor(now - this.activeSince) }
    this.activeSince = now
  }
  dispose() {
    this.flush()
    this.lifecycle.abort()
    this.revealSpeech?.()
    this.world.dispose()
    this.sound.dispose()
    this.resetTitle()
    this.node.remove()
  }
  private fill(text: string) {
    return text.replaceAll('{nama}', () => this.run.name)
  }

  private addHints(
    nodes: Node[],
    hints: number,
    failures: number,
    show: (level: number) => void,
    reveal: () => void,
  ) {
    const puzzle = story.puzzles[this.run.step]!
    for (const hint of puzzle.help.slice(0, hints)) nodes.push(element('p', hint, 'story-feedback'))
    const available = Math.max(1, Math.min(2, failures))
    if (hints < available) nodes.push(button(story.ui.hint, () => show(hints + 1)))
    if (failures >= 3) nodes.push(button(story.ui.show, reveal))
  }
  private showRadio(hints = 0) {
    const dial = element('div', undefined, 'radio-dial')
    const title = element('strong', undefined, 'radio-frequency')
    const readout = element('p', undefined, 'radio-transcript')
    readout.setAttribute('role', 'status')
    const label = element('label', radio.display)
    label.htmlFor = 'radio-range'
    const slider = element('input')
    slider.id = 'radio-range'
    slider.type = 'range'
    slider.min = '0'
    slider.max = String(radio.channels.length - 1)
    slider.step = '1'
    const presets = element('div', undefined, 'radio-presets')
    const set = (index: number, play = true) => {
      this.channel = (index + radio.channels.length) % radio.channels.length
      const station = radio.channels[this.channel]!
      slider.value = String(this.channel)
      slider.setAttribute('aria-valuetext', station.frequency + ' FM')
      title.textContent = station.frequency + ' FM'
      readout.textContent = station.text
      Array.from(presets.children).forEach((button, i) =>
        button.setAttribute('aria-pressed', String(i === this.channel)),
      )
      if (play) this.sound.radio(this.channel)
    }
    radio.channels.forEach((entry, i) => presets.append(button(entry.frequency, () => set(i))))
    slider.addEventListener('input', () => set(Number(slider.value)))
    const controls = element('div', undefined, 'radio-controls')
    for (const [text, accessible, change] of [
      ['‹', radio.previous, -1],
      ['›', radio.next, 1],
    ] as const) {
      const control = button(text, () => set(this.channel + change))
      control.setAttribute('aria-label', accessible)
      controls.append(control)
    }
    controls.insertBefore(title, controls.lastChild)
    dial.append(controls, label, slider, presets, readout)
    set(this.channel, false)
    const logo = element('div', '▰ ▰ ▰', 'radio-logo')
    logo.setAttribute('aria-hidden', 'true')
    const nodes: Node[] = [
      logo,
      element('p', radio.legend),
      element('p', story.proofs[1]!.text),
      dial,
    ]
    if (this.feedback) nodes.push(element('p', this.feedback, 'story-feedback'))
    if (this.run.step === 2) {
      this.addHints(
        nodes,
        hints,
        this.run.errorsByPuzzle[2],
        (next) => this.showRadio(next),
        () => {
          set(
            radio.channels.findIndex((entry) => entry.frequency === keys[2]),
            false,
          )
          this.showRadio(2)
        },
      )
      nodes.push(
        button(
          radio.lock,
          () => this.submit(2, radio.channels[this.channel]!.frequency),
          'primary',
        ),
      )
    }
    nodes.push(button(story.ui.return, () => this.showScene()))
    this.panel.show(radio.title, nodes, this.sceneTrigger, 'scene')
  }
  private tapeDetails(): Node[] {
    const status = element('p', radio.transcript, 'story-feedback')
    const audioStatus = element('p')
    audioStatus.setAttribute('role', 'status')
    const play = button(radio.play, () => {
      this.sound.tape()
      audioStatus.textContent = this.sound.enabled ? radio.played : radio.silent
    })
    const table = element('table', undefined, 'radio-schedule')
    table.append(element('caption', radio.table))
    const head = element('thead'),
      row = element('tr'),
      body = element('tbody')
    for (const heading of radio.headers) {
      const cell = element('th', heading)
      cell.scope = 'col'
      row.append(cell)
    }
    head.append(row)
    for (const entry of radio.schedule) {
      const row = element('tr')
      for (const value of entry) row.append(element('td', value))
      body.append(row)
    }
    table.append(head, body)
    return [status, play, audioStatus, table]
  }
  private showTape() {
    const nodes = [proofArt(this.run.sideB ? 'tape-back' : 'tape'), ...this.tapeDetails()]
    if (this.run.step >= 4) {
      if (this.run.sideB) nodes.push(element('h3', radio.sideTitle), element('p', radio.side))
      else
        nodes.push(
          button(radio.flip, () => {
            this.act({ type: 'recover', proof: 'sideB' })
            this.showTape()
          }),
        )
    }
    nodes.push(button(story.ui.return, () => this.showScene()))
    this.panel.show(radio.cassette, nodes, this.sceneTrigger, 'scene')
  }
  private maps() {
    const nodes: Node[] = [
      element('h3', story.ui.before),
      snapshot('sore'),
      element('p', story.ui.mapText),
    ]
    if (this.run.step >= 4) {
      const comparison = element('ul')
      for (const text of radio.compare) comparison.append(element('li', text))
      nodes.push(element('h3', story.ui.after), snapshot('malam'), comparison)
    }
    return nodes
  }
  private openSettings(trigger: HTMLElement) {
    const status = element('p')
    status.setAttribute('role', 'status')
    const sound = button(this.sound.enabled ? radio.mute : radio.enable, () => {
      if (this.sound.enabled) {
        this.sound.mute()
        this.prefs.audio = false
        this.storage.writePrefs(this.prefs)
        this.openSettings(trigger)
      } else
        void this.sound.enable().then((enabled) => {
          if (enabled) {
            this.prefs.audio = true
            this.storage.writePrefs(this.prefs)
            if (sound.isConnected) this.openSettings(trigger)
          } else status.textContent = radio.soundUnavailable
        })
    })
    const forget = button(endingText.forget, () => {
      this.panel.show(
        endingText.forgetAsk,
        [
          button(
            endingText.forgetYes,
            () => {
              this.storage.forgetHistory()
              this.priorVisits = 0
              this.openSettings(trigger)
            },
            'primary',
          ),
          button(endingText.forgetNo, () => this.openSettings(trigger)),
        ],
        trigger,
      )
    })
    const exportSave = button(save.export, () => {
      this.flush()
      exportRun(this.run)
    })
    const home = button(save.home, this.restart)
    settings(
      this.panel,
      this.storage,
      this.prefs,
      (prefs) => {
        this.prefs = prefs
        this.storage.writePrefs(prefs)
        this.sound.volume(prefs.music, prefs.effects)
        if (!prefs.personal) this.resetTitle()
        this.updateWorld()
      },
      trigger,
      [sound, exportSave, home, forget, status],
    )
  }
  private resetTitle() {
    window.clearTimeout(this.titleTimer)
    document.title = this.baseTitle
  }
  private onVisibility() {
    this.sound.refresh()
    if (document.hidden) {
      this.flush()
      this.activeSince = undefined
      this.wasHidden = true
      this.resetTitle()
      return
    }
    if (!this.run.decision) this.activeSince = performance.now()
    if (
      !this.wasHidden ||
      !this.prefs.personal ||
      this.phase !== 'malam' ||
      this.run.personalSeen ||
      this.run.decision
    )
      return
    this.act({ type: 'personal' })
    document.title = radio.tab
    this.titleTimer = window.setTimeout(() => this.resetTitle(), 4000)
  }

  openBook(tab: Tab, trigger?: HTMLElement, resume?: () => void) {
    const tabs = element('div', undefined, 'book-tabs')
    for (const key of Object.keys(id.book.tabs) as Tab[]) {
      const control = button(id.book.tabs[key], () => this.openBook(key, trigger, resume))
      control.setAttribute('aria-pressed', String(tab === key))
      tabs.append(control)
    }
    const content: Node[] = [tabs]
    if (tab === 'kiriman')
      content.push(
        element('h3', id.opening.number),
        waybill(this.run.name),
        element('p', id.opening.motto),
      )
    else if (tab === 'denah') {
      const list = element('ul', undefined, 'place-list')
      for (const place of ids) {
        const item = element('li')
        item.append(
          button(placeName(place, this.phase), () => {
            this.panel.dialog.close()
            this.world.go(place)
          }),
        )
        list.append(item)
      }
      content.push(element('h3', id.book.places), list, ...this.maps())
    } else if (tab === 'petunjuk') {
      content.push(element('p', story.goals[this.run.step]!))
      if (this.run.firstReply)
        content.push(
          element(
            'p',
            this.run.reply === 'dengar' ? story.replies.answerDengar : story.replies.answerBuru,
          ),
        )
      if (this.run.step >= 1) {
        content.push(element('h3', story.ui.observers))
        for (const key of witnesses) {
          content.push(
            element(
              'p',
              story.cast[key].name +
                ' · ' +
                (this.run.interviews.includes(key) ? story.interviews[key] : story.ui.missing),
            ),
          )
        }
      }
      for (const proof of story.proofs.slice(0, this.run.step))
        content.push(element('p', this.fill(proof.text)))
      if (this.run.personalSeen) content.push(element('p', radio.personalLine))
    } else {
      for (const proof of story.proofs.slice(0, this.run.step))
        content.push(element('h3', proof.title), element('p', this.fill(proof.text)))
      if (this.run.step >= 3)
        content.push(
          element('p', this.run.firstReply === 'buru' ? radio.warningBuru : radio.warningDengar),
          element('p', radio.nisa),
          ...this.tapeDetails(),
        )
      if (this.run.sideB) content.push(element('h3', radio.sideTitle), element('p', radio.side))
      if (this.run.photo)
        content.push(
          element('h3', story.photo.title),
          element('p', story.photo.front),
          element('p', story.photo.text),
        )
      if (this.run.step === 0) content.push(element('p', id.book.empty))
    }
    if (resume) content.push(button(story.ui.return, resume))
    this.panel.show(id.book.name, content, trigger, 'book')
  }
}
export type { Profile } from './core/journey'
