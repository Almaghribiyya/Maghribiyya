import '@fontsource-variable/plus-jakarta-sans/wght.css'
import '@fontsource-variable/pixelify-sans/wght.css'
import './style.css'
import './game.css'
import id from './content/id.json'
import { paintLogo, paintVillage } from './village'
import { Game, type Profile } from './game'
import { button, element, find, Panel } from './ui'
import { character } from './world/pixels'
import { StorageService } from './storage'
import { SaveMenu } from './save-menu'
import { start as startRun, type Journey } from './core/journey'
import type { Slot } from './core/save'
import save from './content/save.json'
import endingText from './content/finale.json'

const dialog = find<HTMLDialogElement>('#opening-dialog')
const profile = find<HTMLFormElement>('#profile')
const receipt = find('#receipt')
const name = find<HTMLInputElement>('#name')
const view = find<HTMLCanvasElement>('#view')
const start = find('#enter')
const opening = find('main')
const panel = new Panel()
let pending: Profile | undefined
let game: Game | undefined
const storage = new StorageService()
const paintOpening = (time = 0) => paintVillage(view, storage.history().last, time)
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)')
let openingTimer = 0
function openingMotion() {
  window.clearInterval(openingTimer)
  if (opening.hidden || document.hidden || systemMotion.matches) return
  openingTimer = window.setInterval(() => {
    const prefs = storage.prefs()
    if (!prefs.minimum && !prefs.light) paintOpening(performance.now() / 1400)
  }, 1100)
}
document.addEventListener('visibilitychange', openingMotion)
systemMotion.addEventListener('change', openingMotion)
const menus = new SaveMenu(panel, storage, launch, openingControls)
const controls = find('#opening-controls')
controls.className = 'opening-actions'
function openingControls() {
  const saveButton = button(save.title, () => menus.open(saveButton))
  const settingsButton = button(id.world.settings, () => {
    const forget = button(endingText.forget, () => {
      panel.show(
        endingText.forgetAsk,
        [
          button(endingText.forgetYes, () => {
            storage.forgetHistory()
            paintOpening()
            settingsButton.click()
          }),
          button(endingText.forgetNo, () => settingsButton.click()),
        ],
        settingsButton,
      )
    })
    menus.initialSettings(settingsButton)
    panel.body.prepend(forget)
  })
  controls.replaceChildren(saveButton, settingsButton)
  const saved = storage.list().some(({ run }) => run !== null)
  if (saved) {
    const resume = button(save.continue, () => menus.open(resume))
    controls.prepend(resume)
  }
}
openingControls()
openingMotion()

for (const node of document.querySelectorAll<HTMLElement>('[data-copy]')) {
  const key = node.dataset.copy as keyof typeof id.opening
  node.textContent = id.opening[key]
}
name.placeholder = id.opening.alias
name.addEventListener('invalid', () => name.setCustomValidity(id.opening.nameRequired))
name.addEventListener('input', () => name.setCustomValidity(''))
for (const avatar of ['l', 'p'] as const) {
  const canvas = element('canvas', undefined, 'avatar-preview')
  canvas.width = 28
  canvas.height = 28
  canvas.setAttribute('aria-hidden', 'true')
  character(canvas.getContext('2d')!, 14, 25, avatar)
  find('label:has([value="' + avatar + '"])').append(canvas)
}
paintLogo(find('#logo'))
new ResizeObserver(() => {
  if (!opening.hidden) paintOpening()
}).observe(view)
start.addEventListener('click', () => {
  dialog.showModal()
  name.focus()
})
profile.addEventListener('submit', (event) => {
  event.preventDefault()
  const alias = name.value.trim()
  if (!alias) return name.focus()
  pending = { name: alias, avatar: new FormData(profile).get('avatar') === 'p' ? 'p' : 'l' }
  find('#sender').textContent = alias
  profile.hidden = true
  receipt.hidden = false
  dialog.setAttribute('aria-labelledby', 'number')
  find('#number').focus()
})
find('#find-address').addEventListener('click', () => {
  if (!pending) return
  const run = startRun(
    pending,
    crypto.randomUUID?.() ?? Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
  )
  const empty = storage.list().find(({ run }) => !run)
  if (empty) {
    storage.write(empty.slot, run, true)
    launch(empty.slot, run)
  } else {
    dialog.close()
    menus.choose(run, false, start)
  }
})
function launch(slot: Slot, run: Journey) {
  game?.dispose()
  if (panel.dialog.open) panel.dialog.close()
  if (dialog.open) dialog.close()
  game = new Game(run, panel, storage, slot, showOpening)
  opening.hidden = true
  openingMotion()
  opening.after(game.node)
  game.node.querySelector('button')?.focus()
  game.restore()
}
function showOpening() {
  panel.dialog.close()
  game?.dispose()
  game = undefined
  opening.hidden = false
  openingControls()
  paintOpening()
  openingMotion()
  name.value = ''
  start.focus()
}
find('#opening-dialog .close').addEventListener('click', () => dialog.close())
dialog.addEventListener('close', () => {
  if (dialog.open) return
  dialog.setAttribute('aria-labelledby', 'heading')
  receipt.hidden = true
  profile.hidden = false
  if (!opening.hidden) start.focus()
})
