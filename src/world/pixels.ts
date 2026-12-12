import { door, height, ids, segments, tile, width, type Place, type Point } from './map'

export type Phase = 'sore' | 'senja' | 'malam'
export type Avatar = 'l' | 'p'
export type Facing = 'down' | 'left' | 'right' | 'up'
export const people = ['yati', 'darma', 'ucup', 'wiryo', 'nisa', 'dimas', 'hasan'] as const
export type Person = (typeof people)[number]
const roofs: Record<Place, string> = {
  pos: '#b9824f',
  warung: '#965b4e',
  biru: '#56748c',
  bengkel: '#798476',
  rt: '#ad7656',
  hijau: '#4c7861',
  studio: '#84766d',
  ronda: '#936f55',
  foto: '#7b625c',
  tua: '#555b61',
}
const coats = ['#d69158', '#a39b67', '#749395', '#aead9d', '#967593', '#bc7758', '#677e68']
export const ink = '#17232d'
const paper = '#e8dfca'
const noise = (n: number) => ((n * 12719 + n * n * 31) % 101) / 101

export function pixels(
  c: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  c.fillStyle = color
  c.fillRect(Math.round(x), Math.round(y), w, h)
}

export function character(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  id: Person | Avatar,
  frame = -1,
  face: Facing = 'down',
  riding = false,
) {
  c.save()
  c.translate(Math.round(x), Math.round(y))
  c.scale(face === 'left' ? -1 : 1, 1)
  const coat = coats[people.indexOf(id as Person)] ?? '#326769'
  const courier = id === 'p' || id === 'l'
  const offset = riding ? 5 : 0
  const box = (color: string, x: number, y: number, w: number, h: number) =>
    pixels(c, color, x, y - offset, w, h)
  pixels(c, '#19282f88', -9, -2, 20, 3)
  if (riding) {
    pixels(c, ink, -11, -6, 7, 7)
    pixels(c, ink, 6, -6, 7, 7)
    pixels(c, '#aab6ad', -9, -4, 3, 3)
    pixels(c, '#aab6ad', 8, -4, 3, 3)
    pixels(c, '#427d78', -8, -9, 18, 5)
    pixels(c, paper, 6, -13, 4, 6)
    pixels(c, '#bb874d', -12, -12, 6, 4)
  }
  box(ink, -5, -18, 10, 14)
  box(face === 'up' ? '#44392f' : '#bf8c65', -4, -17, 8, 7)
  if (face !== 'up') {
    box(ink, 1, -15, 2, 1)
    if (face === 'down' && frame !== -2) box(ink, -3, -15, 2, 1)
  }
  box(courier ? paper : ink, -5, -20, 10, 4)
  if (id === 'p' || id === 'nisa' || id === 'yati') box(ink, -6, -17, 3, 8)
  if (id === 'darma' || id === 'hasan') box('#d2c5a8', -5, -21, 10, 4)
  if (id === 'wiryo') box('#d9cead', -5, -20, 10, 3)
  box(coat, -6, -10, 12, 6)
  box(courier ? paper : '#b9a382', -1, -10, 2, 6)
  if (courier) {
    if (face === 'up') box('#ba894f', -4, -10, 8, 5)
    else box('#ba894f', -8, -9, 4, 6)
  }
  const gait = frame < 0 ? 0 : frame % 4
  const left = [4, 3, 4, 4][gait]!
  const right = [4, 4, 4, 3][gait]!
  box(ink, -4 - (gait === 1 ? 1 : 0), -4, 3, left)
  box(ink, 2 + (gait === 3 ? 1 : 0), -4, 3, right)
  if (gait === 2) box(coat, 5, -10, 2, 4)
  c.restore()
}

function building(c: CanvasRenderingContext2D, id: Place, x: number, y: number, phase: Phase) {
  const box = (color: string, dx: number, dy: number, w: number, h: number) =>
    pixels(c, color, x + dx, y + dy, w, h)
  if (id === 'tua' && phase !== 'malam') {
    box('#7a7757', -29, -37, 58, 28)
    for (let j = 0; j < 7; j++) box('#928863', -26 + j * 8, -30 + (j % 3) * 5, 4, 2)
    box('#a39062', -28, -13, 56, 2)
    return
  }
  const w = id === 'ronda' ? 18 : id === 'studio' || id === 'bengkel' ? 35 : 29
  const roof = id === 'biru' && phase === 'malam' ? '#72675b' : roofs[id]
  box('#20312a55', -w + 6, -46, w * 2 + 3, 43)
  box('#514c3e', -w, -33, w * 2, 29)
  box(id === 'biru' && phase !== 'malam' ? '#7691a2' : '#aa9671', -w + 2, -28, w * 2 - 4, 22)
  box('#413c34', -w - 3, -51, w * 2 + 6, 25)
  box(roof, -w, -49, w * 2, 19)
  box(roof, -w + 5, -53, w * 2 - 10, 7)
  for (let j = -w + 4; j < w - 4; j += 7) {
    box('#e6c89a35', j, -49, 3, 17)
    box('#1d292b33', j + 3, -44, 1, 13)
  }
  box('#262c2d', -6, -24, 12, 20)
  box(phase === 'sore' ? '#747356' : '#f2bd72', -4, -22, 8, 13)
  box('#c7ae83', -11, -5, 22, 3)
  if (id !== 'ronda') {
    for (const side of [-1, 1]) {
      box('#373f3e', side * 17 - 5, -23, 11, 12)
      box(phase === 'sore' ? '#9eb4a0' : '#e0ba7c', side * 17 - 3, -21, 7, 8)
    }
  }
  if (id === 'warung') {
    for (let j = -30; j < 30; j += 6) box(j % 12 === 0 ? '#b86b53' : '#dfcda0', j, -28, 6, 10)
    box('#866343', -22, -13, 16, 5)
    box('#d1b472', -20, -17, 3, 4)
    box('#8baf7f', -14, -18, 5, 5)
  }
  if (id === 'pos') {
    box('#d7a951', -27, -13, 12, 12)
    box(ink, -25, -11, 8, 2)
  }
  if (id === 'biru')
    for (const side of [-17, 17]) {
      box(ink, side, -22, 1, 11)
      box(ink, side - 4, -18, 9, 1)
    }
  if (id === 'hijau') {
    box('#648766', -16, -58, 32, 18)
    box('#344c40', -19, -42, 38, 3)
  }
  if (id === 'rt' || id === 'foto') {
    box(ink, -11, -36, 22, 9)
    box(paper, -7, -33, 14, 3)
    if (id === 'foto') box('#819d9b', -3, -35, 6, 7)
  }
  if (id === 'tua') {
    box('#ead19b', -22, -21, 8, 8)
    box('#373f3e', -18, -22, 6, 6)
    box('#e7c77c', 10, -12, 8, 4)
  }
  if (id === 'studio') {
    box(ink, 24, -66, 2, 41)
    box('#a9a39b', 18, -62, 16, 2)
    box('#a9a39b', 21, -57, 11, 2)
    if (phase === 'sore') {
      box('#baaa78', -21, -21, 7, 8)
      box('#393537', -19, -19, 3, 6)
      box('#393537', -20, -15, 5, 2)
    }
    box('#a95f53', -16, -38, 29, 8)
    for (let j = 0; j < 3; j++) box(paper, -10 + j * 8, -36, 4, 3)
  }
  if (id === 'bengkel') {
    box(ink, -28, -21, 10, 12)
    box('#a29778', -25, -18, 4, 5)
    if (phase !== 'sore')
      for (let j = 0; j < 5; j++) box(j % 2 ? '#737d78' : '#9b9f8d', -13, -24 + j * 4, 26, 4)
  }
  if (id === 'ronda') {
    box('#bc8c5c', 8, -28, 5, 20)
    box(ink, 9, -24, 2, 9)
  }
}

export function landscape(c: CanvasRenderingContext2D, phase: Phase) {
  const base = phase === 'sore' ? '#7b8b64' : phase === 'senja' ? '#566f65' : '#384e50'
  pixels(c, base, 0, 0, width, height)
  for (let i = 0; i < 1040; i++) {
    const x = (i % 40) * tile,
      y = Math.floor(i / 40) * tile
    pixels(
      c,
      i % 3 ? '#283d3525' : '#b8bc7a25',
      x + noise(i) * 11,
      y + noise(i + 3) * 12,
      3 + (i % 4),
      2,
    )
  }
  for (let i = 0; i < 6; i++) {
    pixels(c, i % 2 ? '#5d7550' : '#708859', 34, 29 + i * 14, 76, 12)
    pixels(c, '#b1ad684d', 37, 39 + i * 14, 70, 2)
  }
  pixels(c, '#b9b18244', 337, 33, 65, 48)
  for (let i = 0; i < height; i += 4) {
    const bend = Math.trunc(Math.sin((i - 224) / 55) * 8)
    pixels(c, '#556b61', 413 + bend, i, 55, 4)
    pixels(c, phase === 'malam' ? '#38596a' : '#577d85', 419 + bend, i, 43, 4)
    if (i % 12 === 0) pixels(c, '#9bafae66', 424 + bend + noise(i) * 22, i, 10, 1)
  }
  for (const { a, b } of segments) {
    const main = a.y === 14 && b.y === 14
    const half = main ? 9 : 5
    const x = a.x * tile - half,
      y = a.y * tile - half
    const w = (b.x - a.x) * tile + 2 * half,
      h = (b.y - a.y) * tile + 2 * half
    pixels(c, '#434f42', x - 2, y - 2, w + 4, h + 4)
    pixels(c, main ? '#998c72' : '#aa9a72', x, y, w, h)
    if (main) for (let j = x + 8; j < x + w - 3; j += 15) pixels(c, '#c8b38d', j, a.y * tile, 7, 1)
  }
  for (let x = 415; x < 470; x += 5) pixels(c, x % 2 ? '#917256' : '#ad8a62', x, 213, 4, 22)
  for (const y of [210, 235]) pixels(c, '#514638', 410, y, 64, 3)
  for (let i = 0; i < 31; i++) {
    const x = i % 2 ? 11 + noise(i) * 16 : 579 + noise(i) * 49
    const y = 8 + i * 13
    pixels(c, '#273b37', x - 6, y - 6, 17, 10)
    pixels(c, '#486348', x - 4, y - 10, 13, 10)
    pixels(c, '#81935b', x - 2, y - 10, 7, 4)
  }
  for (const id of ids) {
    const d = door(id)
    building(c, id, d.x * tile, d.y * tile, phase)
  }
  if (phase !== 'malam') {
    pixels(c, '#4a3b32', 143, 216, 9, 4)
    pixels(c, '#4a3b32', 151, 213, 4, 5)
    pixels(c, '#c49e70', 153, 213, 2, 2)
  }
  if (phase === 'senja') pixels(c, '#31465c20', 0, 0, width, height)
  if (phase === 'malam') {
    pixels(c, '#1726333e', 0, 0, width, height)
    for (const id of ids) {
      const d = door(id)
      const x = d.x * tile,
        y = d.y * tile
      pixels(c, '#ebb76a24', x - 12, y - 7, 24, 15)
      pixels(c, '#efc78a', x - 3, y - 21, 6, 9)
    }
  }
}

export function snapshot(phase: Phase) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  landscape(canvas.getContext('2d')!, phase)
  return canvas
}

export const toPixels = (p: Point) => ({ x: p.x * tile, y: p.y * tile })
