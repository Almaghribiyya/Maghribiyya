import type { Ending } from './core/rules'
import { character } from './world/pixels'

// Gambar pembuka dibuat dari petak warna. Grid mengikuti ukuran layar.
export function paintLogo(c: HTMLCanvasElement) {
  const alphabet: Record<string, number[]> = {
    S: [15, 16, 16, 14, 1, 1, 30],
    A: [14, 17, 17, 31, 17, 17, 17],
    L: [16, 16, 16, 16, 16, 16, 31],
    H: [17, 17, 17, 31, 17, 17, 17],
    M: [17, 27, 21, 21, 17, 17, 17],
    T: [31, 4, 4, 4, 4, 4, 4],
  }
  c.width = 272
  c.height = 37
  const g = c.getContext('2d')!
  for (const [offset, color] of [
    [5, '#122631'],
    [3, '#ac7446'],
    [0, '#f9eacc'],
  ] as const) {
    g.fillStyle = color
    let x = 1
    for (const letter of 'SALAH ALAMAT') {
      if (letter === ' ') {
        x += 9
        continue
      }
      alphabet[letter]!.forEach((row, y) => {
        for (let i = 0; i < 5; i++) if (row & (16 >> i)) g.fillRect(x + i * 4, 4 * y + offset, 5, 4)
      })
      x += 24
    }
  }
}

export function paintVillage(c: HTMLCanvasElement, ending: Ending | null = null, time = 0) {
  const zoom = Math.max(2, Math.round(Math.min(c.clientWidth / 360, c.clientHeight / 230)))
  const w = (c.width = Math.round(c.clientWidth / zoom)),
    h = (c.height = Math.round(c.clientHeight / zoom))
  const g = c.getContext('2d')!
  let seed = 71103
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pick = (n: number) => Math.floor(rand() * n)
  const rect = (x: number, y: number, a: number, b: number, color: string) => {
    g.fillStyle = color
    g.fillRect(Math.floor(x), Math.floor(y), Math.ceil(a), Math.ceil(b))
  }
  const sky = g.createLinearGradient(0, 0, 0, h * 0.74)
  ;['#142534', '#223c4a', '#406064', '#c69570', '#f6bd79'].forEach((v, i) =>
    sky.addColorStop([0, 0.5, 0.77, 0.91, 1][i]!, v),
  )
  g.fillStyle = sky
  g.fillRect(0, 0, w, h)
  for (let i = 0; i < w / 4; i++) {
    const x = pick(w),
      y = pick(h * 0.58)
    if (Math.abs(x - w / 2) > w * 0.33 || y < h * 0.16) rect(x, y, 1, 1, '#e7eed34b')
  }
  for (let i = 0; i < 28; i++) {
    const x = pick(w),
      y = h * (0.48 + rand() * 0.21)
    for (let j = 0; j < 5; j++) rect(x + pick(11), y + pick(4), 3 + pick(22), 1, '#d9b28c24')
  }
  const mid = w / 2
  const base = Math.floor(h * 0.72)
  // Bukit berlapis, diikuti atap yang jauh.
  for (let k = 0; k < 3; k++)
    for (let x = 0; x < w; x++) {
      const y =
        base -
        2 +
        k * 4 -
        Math.abs(x - mid) * 0.12 +
        Math.sin(x * 0.075 + k) * 3 +
        Math.cos(x * 0.13 + k) * 2 -
        pick(k + 1)
      rect(x, y, 1, h, ['#687774', '#465e5d', '#2b484b'][k]!)
    }
  for (let i = 0; i < 32; i++) {
    const x = pick(w),
      y = base + pick(6)
    rect(x, y, 7, 6, '#263e45')
    rect(x + 1, y - 2, 5, 2, '#263e45')
    rect(x + 1, y + 2, 1, 1, '#eeb566')
  }
  const road = '#5a655f'
  for (let y = base + 6; y < h; y++) {
    const t = (y - base - 6) / (h - base - 6),
      center = mid + Math.sin(t * 5) * w * 0.036,
      half = w * (0.018 + 0.22 * t)
    rect(0, y, w, 1, '#203f41')
    rect(center - half - 4, y, half * 2 + 8, 1, '#354e4b')
    rect(center - half, y, half * 2, 1, road)
    for (let b = 0; b < 3; b++)
      rect(
        center - half + rand() * half * 2,
        y,
        1 + t * pick(8),
        1,
        b === 0 ? '#9d906e' : '#465856',
      )
  }
  function tree(x: number, y: number, size: number) {
    rect(x - 1, y - size, 3, size, '#122a33')
    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i < 24; i++) {
        const a = rand() * 6.28,
          r = rand() * size * 0.43
        const px = x + Math.sin(a) * r,
          py = y - size + Math.cos(a) * r * 0.8 - layer * size * 0.115
        const s = 1 + pick(size * 0.15)
        rect(px - s, py - s, s * 2, s * 2, ['#132d35', '#1f4142', '#30544b'][layer]!)
        if (rand() < 0.5) rect(px - s, py - s, 2, 1, '#567263')
      }
    }
  }
  function house(x: number, foot: number, s: number) {
    rect(x - 2 * s, foot, 29 * s, 2 * s, '#132f36')
    rect(x, foot - 12 * s, 25 * s, 12 * s, '#325256')
    rect(x + 1 * s, foot - 10 * s, 15 * s, 10 * s, '#a7865b')
    rect(x + 2 * s, foot - 9 * s, 5 * s, 9 * s, '#203b3d')
    rect(x + 9 * s, foot - 8 * s, 5 * s, 5 * s, '#ffce70')
    rect(x + 11 * s, foot - 8 * s, s, 5 * s, '#935137')
    rect(x + 9 * s, foot - 6 * s, 5 * s, s, '#935137')
    rect(x + 18 * s, foot - 7 * s, 4 * s, 4 * s, '#d89051')
    rect(x + 20 * s, foot - 7 * s, s, 4 * s, '#2c4142')
    rect(x - 2 * s, foot - 12 * s, 29 * s, 2 * s, '#142d32')
    for (let i = 0; i < 7; i++) {
      rect(x + (i - 2) * s, foot - (i + 13) * s, (29 - i * 2) * s, s, i % 2 ? '#723e36' : '#995948')
      for (let t = i - 1; t < 26 - i; t += 4) rect(x + t * s, foot - (i + 13) * s, s, s, '#804536')
    }
    rect(x + 4 * s, foot - 20 * s, 17 * s, s, '#bd7352')
  }
  for (let i = 0; i < w; i++) {
    const y = base + 9 + pick(Math.max(1, h - base - 9)),
      dir = pick(2) ? 1 : -1
    const x = mid + dir * (w * (0.084 + rand() * 0.45 + ((y - base) / h) * 0.55))
    rect(x, y, 1 + pick(4), 1, pick(2) ? '#334e47' : '#142e34')
    if (i % 6 === 1) rect(x, y - 1, 1, 1, '#bb8d4d')
  }
  for (const dir of [-1, 1]) {
    const side = (dist: number) => mid + dir * dist
    const s = Math.max(0.75, Math.min(h / 150, w / 145))
    for (let k = 0; k < 8; k++) tree(side((26 + pick(w * 0.5)) * s), base + 5, (9 + pick(18)) * s)
    if (ending !== 'salah' || dir === -1) house(side(25 * s) - 12 * s, base + 10 * s, s * 0.72)
    house(side(49 * s) - 12 * s, base + 16 * s, s * 1.28)
    const x = side(32 * s),
      y = base - 29 * s
    rect(x, y, 2 * s, 43 * s, '#142d35')
    rect(x - 4 * s, y + 2 * s, 10 * s, s, '#142d35')
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < mid; i++)
        rect(x + i * dir, y + 2 * s + k * 3 + Math.sin(i / 26) * 4 - i * 0.26, 1, 1, '#142d35')
    rect(x - 5 * s * dir, y + 7 * s, 6 * s * dir, 1, '#17232d')
    const lamp = x - 5 * s * dir
    const glow = g.createRadialGradient(lamp, y + 8 * s, 0, lamp, y + 8 * s, 10 * s)
    glow.addColorStop(0, 'rgba(255,205,112,' + (0.35 + Math.sin(time + dir) * 0.04) + ')')
    glow.addColorStop(1, '#ffcd7000')
    g.fillStyle = glow
    g.fillRect(lamp - 10 * s, y - 2 * s, 20 * s, 20 * s)
    rect(lamp - 1, y + 8 * s, 3, 2, '#ffdf89')
    for (let i = 0; i < 10; i++)
      tree(side(w * (0.315 + rand() * 0.25)), h + pick(8), s * (9 + pick(16)))
    tree(side(w * 0.485), h - 9, s * 44)
    for (let i = 0; i < 7; i++) {
      const x = side(w * 0.44 + i * 1.5) + Math.sin(time + i) * 2
      rect(x, h * 0.82 + i * 3 + Math.cos(time + i) * 2, 1, 1, '#82926d')
    }
  }
  if (ending === 'tepat') {
    rect(mid - 19, h * 0.88, 39, 4, '#b5a78c80')
    rect(mid - 12, h * 0.91, 27, 2, '#e1b78099')
    rect(mid + 8, h * 0.94, 20, 2, '#b0b8a780')
  }
  if (ending !== 'kembali') {
    g.save()
    g.translate(mid - 33, h * 0.87)
    g.scale(0.48, 0.48)
    character(g, 0, 0, 'hasan')
    g.restore()
  }
  if (ending === 'nol') {
    rect(mid + 27, h * 0.88, 13, 11, '#332c27')
    rect(mid + 28, h * 0.87, 11, 9, '#be9458')
    rect(mid + 33, h * 0.87, 2, 9, '#e6c683')
  }
}
