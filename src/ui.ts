import id from './content/id.json'

export const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text?: string,
  className?: string,
) {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  if (className) node.className = className
  return node
}
export function button(text: string, action: () => void, className?: string) {
  const node = element('button', text, className)
  node.type = 'button'
  node.addEventListener('click', action)
  return node
}

export class Panel {
  readonly dialog = element('dialog', undefined, 'game-panel')
  readonly body = element('div', undefined, 'panel-body')
  readonly heading = element('h2')
  private trigger: HTMLElement | undefined
  constructor() {
    this.heading.id = 'game-heading'
    this.heading.tabIndex = -1
    this.dialog.setAttribute('aria-labelledby', this.heading.id)
    const close = button('×', () => this.dialog.close(), 'close')
    close.setAttribute('aria-label', id.world.close)
    this.dialog.append(close, this.heading, this.body)
    document.body.append(this.dialog)
    this.dialog.addEventListener('close', () => {
      if (!this.dialog.open) this.trigger?.focus({ preventScroll: true })
    })
  }
  show(title: string, content: Node[], trigger?: HTMLElement, kind = '') {
    this.heading.textContent = title
    this.body.replaceChildren(...content)
    this.dialog.dataset.kind = kind
    if (!this.dialog.open) {
      const active = document.activeElement
      this.trigger = trigger ?? (active instanceof HTMLElement ? active : undefined)
      this.dialog.showModal()
    }
    this.dialog.scrollTop = 0
    this.heading.focus({ preventScroll: true })
  }
}

export function waybill(name: string) {
  const list = element('dl')
  for (const [label, value] of [
    [id.opening.sender, name],
    [id.opening.receiver, id.opening.recipient],
    [id.opening.addressLabel, id.opening.address],
    [id.opening.sentLabel, id.opening.sent],
  ] as const)
    list.append(element('dt', label), element('dd', value))
  return list
}
