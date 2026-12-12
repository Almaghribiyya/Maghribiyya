import save from './content/save.json'
import radio from './content/radio.json'
import story from './content/story.json'
import { encode, decode, maxSize, type Slot } from './core/save'
import type { Journey } from './core/journey'
import { phase } from './core/rules'
import { button, element, type Panel } from './ui'
import type { StorageService } from './storage'

export function exportRun(run: Journey) {
  const link = element('a')
  const url = URL.createObjectURL(new Blob([encode(run)], { type: 'application/json' }))
  link.href = url
  link.download = 'salah-alamat-slot.json'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 10000)
}
export function describe(slot: Slot, run: Journey | null) {
  const summary = run
    ? run.name + ' · ' + (run.decision ? save.done : story.clock[phase(run.step)])
    : save.empty
  return save.slot + ' ' + slot + ' · ' + summary
}
export class SaveMenu {
  constructor(
    private readonly panel: Panel,
    private readonly store: StorageService,
    private readonly launch: (slot: Slot, run: Journey) => void,
    private readonly change: () => void,
  ) {}
  open(trigger?: HTMLElement, message?: string) {
    const nodes: Node[] = []
    if (message) nodes.push(element('p', message, 'story-feedback'))
    if (this.store.ephemeral) nodes.push(element('p', save.memory, 'story-feedback'))
    for (const { slot, run } of this.store.list()) {
      const item = element('section', undefined, 'saved-slot')
      item.append(element('h3', describe(slot, run)))
      if (run)
        item.append(
          button(save.continue, () => this.launch(slot, run)),
          button(save.export, () => exportRun(run)),
        )
      nodes.push(item)
    }
    const input = element('input')
    input.type = 'file'
    input.accept = '.json,application/json'
    input.id = 'save-file'
    const label = element('label', save.file)
    label.htmlFor = input.id
    input.addEventListener('change', () => {
      const file = input.files?.[0]
      if (!file) return
      if (file.size > maxSize) {
        this.open(trigger, save.tooBig)
        return
      }
      void file
        .text()
        .then((text) => {
          if (!this.panel.dialog.open || !input.isConnected) return
          const run = decode(text)
          if (run) this.choose(run, true, trigger)
          else this.open(trigger, save.invalid)
        })
        .catch(() => {
          if (input.isConnected) this.open(trigger, save.invalid)
        })
    })
    nodes.push(element('h3', save.import), label, input)
    this.panel.show(save.title, nodes, trigger, 'book')
  }
  choose(run: Journey, imported: boolean, trigger?: HTMLElement) {
    const open = () => {
      const entries = this.store.list()
      const nodes: Node[] = []
      if (imported)
        nodes.push(
          element(
            'p',
            save.summary +
              ' · ' +
              run.name +
              ' · ' +
              (run.decision ? save.done : story.clock[phase(run.step)]),
          ),
        )
      for (const { slot, run: old } of entries) {
        nodes.push(button(describe(slot, old), () => this.confirm(slot, run, imported, trigger)))
      }
      nodes.push(
        button(save.cancel, () => (imported ? this.open(trigger) : this.panel.dialog.close())),
      )
      this.panel.show(save.choose, nodes, trigger)
    }
    open()
  }
  confirm(slot: Slot, run: Journey, imported: boolean, trigger?: HTMLElement) {
    const old = this.store.read(slot)
    const finish = () => {
      this.store.write(slot, run, true)
      this.change()
      if (imported) this.open(trigger, save.imported)
      else this.launch(slot, run)
    }
    const action = old ? save.replaceAction : imported ? save.importAction : save.start
    this.panel.show(
      old ? save.replace : save.choose,
      [
        element('p', describe(slot, old)),
        ...(imported ? [element('p', save.summary + ' · ' + run.name)] : []),
        button(action, finish, 'primary'),
        button(save.cancel, () => this.choose(run, imported, trigger)),
      ],
      trigger,
    )
  }
  initialSettings(trigger: HTMLElement) {
    settings(
      this.panel,
      this.store,
      this.store.prefs(),
      (prefs) => this.store.writePrefs(prefs),
      trigger,
    )
  }
}

export function settings(
  panel: Panel,
  store: StorageService,
  prefs: ReturnType<StorageService['prefs']>,
  change: (prefs: ReturnType<StorageService['prefs']>) => void,
  trigger: HTMLElement,
  extra: Node[] = [],
) {
  const nodes: Node[] = []
  if (store.ephemeral) nodes.push(element('p', save.memory, 'story-feedback'))
  const toggle = (text: string, key: 'light' | 'minimum' | 'personal') => {
    const input = element('input')
    input.type = 'checkbox'
    input.checked = prefs[key]
    input.addEventListener('change', () => {
      prefs[key] = input.checked
      change({ ...prefs })
    })
    const label = element('label', undefined, 'setting-toggle')
    label.append(input, document.createTextNode(text))
    nodes.push(label)
  }
  for (const [label, key] of [
    [save.music, 'music'],
    [save.effects, 'effects'],
  ] as const) {
    const input = element('input')
    input.type = 'range'
    input.min = '0'
    input.max = '100'
    input.value = String(Math.round(prefs[key] * 100))
    input.setAttribute('aria-label', label)
    const value = element('span', input.value + '%')
    input.addEventListener('input', () => {
      prefs[key] = Number(input.value) / 100
      value.textContent = input.value + '%'
      change({ ...prefs })
    })
    const row = element('label', undefined, 'setting-range')
    row.append(document.createTextNode(label + ' '), value, input)
    nodes.push(row)
  }
  const select = element('select')
  select.id = 'text-speed'
  for (const key of ['instant', 'normal', 'slow'] as const) {
    const option = element('option', save[key])
    option.value = key
    select.append(option)
  }
  select.value = prefs.text
  select.addEventListener('change', () => {
    const value = select.value
    if (value === 'instant' || value === 'normal' || value === 'slow') {
      prefs.text = value
      change({ ...prefs })
    }
  })
  const label = element('label', save.text)
  label.htmlFor = select.id
  nodes.push(label, select)
  toggle(save.light, 'light')
  toggle(save.minimum, 'minimum')
  toggle(radio.personal, 'personal')
  if (
    document.fullscreenEnabled &&
    typeof document.documentElement.requestFullscreen === 'function'
  ) {
    const status = element('p')
    status.setAttribute('role', 'status')
    const full = button(document.fullscreenElement ? save.exitFull : save.full, () => {
      const task = document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      void task
        .then(() => {
          full.textContent = document.fullscreenElement ? save.exitFull : save.full
        })
        .catch(() => {
          status.textContent = save.fullFailed
        })
    })
    nodes.push(full, status)
  }
  panel.show('Pengaturan', [...extra, ...nodes], trigger, 'book')
}
