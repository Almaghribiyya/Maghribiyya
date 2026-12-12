import id from './content/id.json'
import endingText from './content/finale.json'
import type { Journey } from './core/journey'
import { finale, score } from './core/rules'
import { button, element } from './ui'

export function duration(ms: number) {
  const seconds = Math.floor(ms / 1000)
  return Math.floor(seconds / 60) + ' menit ' + (seconds % 60) + ' detik'
}
const proofCount = (run: Journey) => run.step + Number(run.photo) + Number(run.sideB)

function rows(run: Journey, masked = false): [string, string][] {
  const decision = run.decision!
  const ending = finale(run, decision)
  const name = masked ? endingText.hidden : run.name
  const labels = endingText.labels
  const trait =
    run.photo && run.sideB
      ? endingText.traits.curious
      : run.reply === 'dengar'
        ? endingText.traits.careful
        : endingText.traits.hurry
  return [
    [labels.courier, name],
    [id.opening.sender, name],
    [id.opening.receiver, endingText.endings[ending].recipient.replace('{nama}', () => name)],
    [id.opening.sentLabel, id.opening.sent],
    [labels.received, endingText.received],
    [labels.duration, duration(run.activeMs)],
    [labels.proof, proofCount(run) + ' / 7'],
    [labels.score, String(score(run))],
    [labels.trait, trait],
    [labels.decision, endingText.decisions[decision]],
    [labels.ending, endingText.endings[ending].title],
    [labels.package, endingText.outcomes[ending]],
  ]
}

async function png(run: Journey, masked: boolean) {
  await document.fonts.load('700 29px "Plus Jakarta Sans Variable"')
  await document.fonts.load('700 52px "Pixelify Sans Variable"')
  const canvas = element('canvas')
  canvas.width = 880
  canvas.height = 1160
  const c = canvas.getContext('2d')!
  c.fillStyle = '#17232d'
  c.fillRect(0, 0, 880, 1160)
  c.fillStyle = '#e8dfca'
  c.fillRect(34, 34, 812, 1092)
  c.fillStyle = '#29494a'
  c.font = '700 29px "Plus Jakarta Sans Variable", sans-serif'
  c.fillText(id.opening.brand, 70, 102)
  c.font = '700 52px "Pixelify Sans Variable", monospace'
  c.fillText(id.opening.number, 70, 165)
  c.strokeStyle = '#59716d'
  c.setLineDash([8, 7])
  c.beginPath()
  c.moveTo(70, 198)
  c.lineTo(810, 198)
  c.stroke()
  for (const [i, [label, value]] of rows(run, masked).entries()) {
    const y = 241 + i * 70
    c.fillStyle = '#29494a'
    c.font = '700 19px "Plus Jakarta Sans Variable", sans-serif'
    c.fillText(label, 70, y, 740)
    c.fillStyle = '#17232d'
    c.font = '700 28px "Plus Jakarta Sans Variable", sans-serif'
    c.fillText(value, 70, y + 32, 740)
  }
  if (run.decision === 'retur') {
    c.font = '500 21px "Plus Jakarta Sans Variable", sans-serif'
    c.fillText(endingText.thanks, 70, 1074, 740)
  }
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error(endingText.failed))),
      'image/png',
    ),
  )
}

export function finalReceipt(run: Journey, restart: () => void) {
  const result = finale(run, run.decision!)
  const list = element('dl', undefined, 'final-rows')
  for (const [label, value] of rows(run)) list.append(element('dt', label), element('dd', value))
  const mask = element('input')
  mask.type = 'checkbox'
  const label = element('label', undefined, 'setting-toggle')
  label.append(mask, document.createTextNode(endingText.hide))
  const status = element('p')
  status.setAttribute('role', 'status')
  const download = button(
    endingText.download,
    () => {
      download.disabled = true
      void png(run, mask.checked)
        .then((blob) => {
          const link = element('a')
          const url = URL.createObjectURL(blob)
          link.href = url
          link.download = 'resi-MGE-071103-000.png'
          document.body.append(link)
          link.click()
          link.remove()
          window.setTimeout(() => URL.revokeObjectURL(url), 10000)
          status.textContent = endingText.saved
        })
        .catch(() => {
          status.textContent = endingText.failed
        })
        .finally(() => {
          download.disabled = false
        })
    },
    'primary',
  )
  const nodes: Node[] = [
    element('p', id.opening.brand, 'tag'),
    element('h3', id.opening.number, 'final-code'),
    element('p', endingText.endings[result].text),
  ]
  if (result === 'tepat' && (!run.photo || !run.sideB))
    nodes.push(element('p', endingText.looseEnd, 'courier-thought'))
  nodes.push(list)
  if (result === 'kembali') nodes.push(element('p', endingText.thanks))
  nodes.push(label, download)
  if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
    const share = button(endingText.share, () => {
      void png(run, mask.checked)
        .then((blob) => {
          const files = [new File([blob], 'resi-MGE-071103-000.png', { type: 'image/png' })]
          if (!navigator.canShare({ files })) throw new Error(endingText.shareFailed)
          return navigator.share({ files, title: endingText.result })
        })
        .then(() => {
          status.textContent = endingText.shared
        })
        .catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === 'AbortError'))
            status.textContent = endingText.shareFailed
        })
    })
    nodes.push(share)
  }
  nodes.push(status, button(endingText.next, restart))
  return nodes
}
