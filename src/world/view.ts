import id from '../content/id.json'
import { button, element } from '../ui'
import { door, height, ids, motor, route, width, type Place, type Point } from './map'
import {
  character,
  snapshot,
  toPixels,
  type Avatar,
  type Phase,
  type Person,
  type Facing,
} from './pixels'

export const placeName = (place: Place, phase: Phase, houseIdentified = false) => {
  if (place === 'tua') {
    if (phase !== 'malam') return id.places.empty
    return houseIdentified ? id.places.tua : id.places.changed
  }
  if (place === 'biru' && phase === 'malam') return id.places.six
  return id.places[place]
}
type Walker = { person: Person; point: Point }
type Options = {
  phase: Phase
  avatar: Avatar
  place: Place
  minimum: boolean
  light: boolean
  people: Walker[]
  houseIdentified: boolean
  goal?: Place
}

export class WorldView {
  readonly node = element('div', undefined, 'world-view')
  readonly canvas = element('canvas')
  readonly markers = element('div', undefined, 'markers')
  readonly cameraControls = element('div', undefined, 'camera-tools')
  private readonly context = this.canvas.getContext('2d')!
  private readonly markerButtons = new Map<Place, HTMLButtonElement>()
  private readonly layers = new Map<Phase, HTMLCanvasElement>()
  private offset = { x: 0, y: 0 }
  private zoom = 1
  private follow = true
  private point: Point
  private path: Point[] = []
  private anchor: Point
  private target: Place | undefined
  private travelId = 0
  private animation = 0
  private last = 0
  private pose = 0
  private face: Facing = 'down'
  private riding = false
  private readonly lifecycle = new AbortController()
  private readonly resize: ResizeObserver
  private scale = 1
  private options: Options

  constructor(
    options: Options,
    private readonly onArrival: (place: Place, trigger: HTMLElement) => void,
    private readonly onTravel: (place: Place, riding: boolean) => void,
  ) {
    this.options = options
    this.point = toPixels(door(options.place))
    this.anchor = door(options.place)
    this.canvas.setAttribute('aria-hidden', 'true')
    this.markers.setAttribute('role', 'group')
    this.markers.setAttribute('aria-label', id.world.map)
    for (const [i, place] of [...ids]
      .sort((a, b) => door(a).y - door(b).y || door(a).x - door(b).x)
      .entries()) {
      const control = button('', () => this.go(place, control), 'door-marker')
      control.append(element('span', String(i + 1), 'door-badge'))
      this.markerButtons.set(place, control)
      this.markers.append(control)
    }
    for (const [glyph, label, action] of [
      [
        '+',
        id.world.zoomIn,
        () => {
          this.zoom = Math.min(2.5, this.zoom + 0.35)
          this.draw()
        },
      ],
      [
        '−',
        id.world.zoomOut,
        () => {
          this.zoom = Math.max(1, this.zoom - 0.35)
          this.draw()
        },
      ],
      [
        '◎',
        id.world.recenter,
        () => {
          this.follow = true
          this.draw()
        },
      ],
    ] as const) {
      const control = button(glyph, action)
      control.setAttribute('aria-label', label)
      this.cameraControls.append(control)
    }
    this.node.append(this.canvas, this.markers, this.cameraControls)
    this.resize = new ResizeObserver(() => this.draw())
    this.resize.observe(this.node)
    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden) {
          cancelAnimationFrame(this.animation)
          this.animation = 0
          this.last = 0
        } else this.animate()
      },
      { signal: this.lifecycle.signal },
    )
    let drag: Point | undefined
    this.node.addEventListener('pointerdown', (event) => {
      if (event.target !== this.canvas || event.button !== 0) return
      drag = { x: event.clientX, y: event.clientY }
      this.node.setPointerCapture(event.pointerId)
    })
    this.node.addEventListener('pointermove', (event) => {
      if (!drag) return
      this.follow = false
      this.offset.x += event.clientX - drag.x
      this.offset.y += event.clientY - drag.y
      drag = { x: event.clientX, y: event.clientY }
      this.draw()
    })
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
      this.node.addEventListener(event, () => {
        drag = undefined
      })
    this.update(options)
  }

  dispose() {
    this.lifecycle.abort()
    this.resize.disconnect()
    cancelAnimationFrame(this.animation)
    this.target = undefined
  }

  update(options: Options) {
    this.options = options
    for (const [place, control] of this.markerButtons) {
      const name = placeName(place, options.phase, options.houseIdentified)
      control.setAttribute('aria-label', name)
      control.title = name
      control.classList.toggle('goal', place === (this.target ?? options.goal))
    }
    this.draw()
    this.animate()
  }

  go(place: Place, trigger?: HTMLElement) {
    this.follow = true
    this.target = place
    this.last = performance.now()
    const token = ++this.travelId
    const start = this.anchor
    this.path = route(start, place).slice(1)
    const origin = toPixels(start)
    if (this.point.x !== origin.x || this.point.y !== origin.y) this.path.unshift(start)
    const arrivalTrigger =
      trigger && !trigger.closest('dialog') ? trigger : this.markerButtons.get(place)!
    this.finish = () => {
      if (token !== this.travelId) return
      this.target = undefined
      this.point = toPixels(door(place))
      this.anchor = door(place)
      this.path = []
      this.riding = false
      this.pose = 0
      this.draw()
      this.onArrival(place, arrivalTrigger)
    }
    const ridingBack = this.path[0] === start && this.point.y === origin.y && start.y === 14
    this.riding =
      ridingBack || (!!this.path[0] && this.path[0] !== start && motor(this.anchor, this.path[0]))
    this.onTravel(place, this.riding)
    if (
      this.options.minimum ||
      Math.hypot(this.point.x - door(place).x * 16, this.point.y - door(place).y * 16) < 1
    ) {
      this.finish()
    } else this.animate()
  }

  private finish = () => {}
  private animate() {
    if (this.animation || document.hidden) return
    if (
      !this.target &&
      (this.options.light || this.options.minimum || this.options.phase === 'sore')
    )
      return
    this.animation = requestAnimationFrame(this.tick)
  }
  private readonly tick = (time: number) => {
    this.animation = 0
    const elapsed = this.last ? Math.max(0, time - this.last) : 16
    this.last = time
    if (this.target) {
      const ridingBefore = this.riding
      this.advance(elapsed)
      if (!this.path.length) {
        this.finish()
        this.animate()
        return
      }
      if (this.riding !== ridingBefore) this.onTravel(this.target, this.riding)
      this.pose = Math.floor(time / 135)
    }
    this.draw(time)
    this.animate()
  }

  private advance(remaining: number) {
    // Waktu frame yang tersisa dipakai pada ruas berikutnya, termasuk saat berganti kendaraan.
    while (remaining > 0 && this.path.length) {
      const next = this.path[0]!
      const end = toPixels(next)
      const dx = end.x - this.point.x
      const dy = end.y - this.point.y
      const distance = Math.hypot(dx, dy)
      if (this.anchor !== next) this.riding = motor(this.anchor, next)
      const duration = distance / (this.riding ? 0.32 : 0.21)
      if (dx) this.face = dx > 0 ? 'right' : 'left'
      else if (dy) this.face = dy > 0 ? 'down' : 'up'
      if (remaining < duration) {
        const fraction = remaining / duration
        this.point = { x: this.point.x + dx * fraction, y: this.point.y + dy * fraction }
        break
      }
      this.point = end
      this.anchor = next
      this.path.shift()
      remaining -= duration
    }
  }

  private draw(time = 0) {
    const w = this.node.clientWidth,
      h = this.node.clientHeight
    if (!w || !h) return
    const dpr = this.options.light ? 1 : Math.min(window.devicePixelRatio, 2)
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr)
      this.canvas.height = Math.round(h * dpr)
    }
    const fill = w < 600 && h > w ? (h / height) * 0.79 : 0.92
    this.scale = Math.max(0.64, Math.min(h / height, Math.max(fill, w / width))) * this.zoom
    if (this.follow)
      this.offset = { x: w / 2 - this.point.x * this.scale, y: h / 2 - this.point.y * this.scale }
    const limit = (o: number, available: number, full: number) =>
      full <= available ? (available - full) / 2 : Math.max(available - full, Math.min(0, o))
    this.offset.x = limit(this.offset.x, w, width * this.scale)
    this.offset.y = limit(this.offset.y, h, height * this.scale)
    const c = this.context
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.fillStyle = '#23363a'
    c.fillRect(0, 0, w, h)
    c.translate(Math.round(this.offset.x), Math.round(this.offset.y))
    c.scale(this.scale, this.scale)
    c.imageSmoothingEnabled = false
    if (!this.layers.has(this.options.phase))
      this.layers.set(this.options.phase, snapshot(this.options.phase))
    c.drawImage(this.layers.get(this.options.phase)!, 0, 0)
    for (const entry of this.options.people) {
      const p = toPixels(entry.point)
      character(c, p.x, p.y, entry.person)
    }
    const idle =
      !this.options.minimum && !this.options.light && Math.floor(time / 850) % 2 === 1 ? -2 : -1
    character(
      c,
      this.point.x,
      this.point.y,
      this.options.avatar,
      this.target ? this.pose : idle,
      this.face,
      this.riding,
    )
    if (this.options.phase === 'senja') {
      c.fillStyle = '#acccd369'
      for (let i = 0; i < (this.options.light ? 27 : 82); i++)
        c.fillRect(
          (i * 137) % width,
          (i * 47 + (this.options.minimum ? 0 : time / 21)) % height,
          1,
          5,
        )
    }
    if (this.options.phase === 'malam') {
      c.fillStyle = '#a3bdba26'
      for (let i = 0; i < 5; i++) {
        const x =
          (i * 152 + ((this.options.minimum || this.options.light ? 0 : time / 180) % 170)) % width
        c.fillRect(x, 76 + i * 65, 95, 5)
        c.fillRect(x + 14, 81 + i * 65, 63, 3)
      }
    }
    for (const [p, control] of this.markerButtons) {
      const d = toPixels(door(p))
      const x = Math.round(this.offset.x) + d.x * this.scale,
        y = Math.round(this.offset.y) + d.y * this.scale
      control.style.transform = 'translate(' + x + 'px, ' + y + 'px) translate(-50%, -38%)'
      control.hidden = x < 21 || y < 18 || x > w - 21 || y > h - 23
      control.classList.toggle('goal', p === (this.target ?? this.options.goal))
    }
  }
}
