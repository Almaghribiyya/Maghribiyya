import { element } from '../ui'
import { character, pixels } from './pixels'
type Prop = 'photo' | 'photo-back' | 'key' | 'flyer' | 'tape' | 'tape-back' | 'note' | 'plate'

export function proofArt(kind: Prop) {
  const canvas = element('canvas', undefined, 'proof-art')
  canvas.width = 128
  canvas.height = 64
  canvas.setAttribute('aria-hidden', 'true')
  const c = canvas.getContext('2d')!
  const b = (color: string, x: number, y: number, w: number, h: number) =>
    pixels(c, color, x, y, w, h)
  const ink = '#26383b',
    paper = '#f2ddb3',
    fold = '#c0a175'
  b('#61736a', 0, 0, 128, 64)
  b('#465b55', 0, 48, 128, 16)
  b('#26383b80', 21, 52, 90, 5)
  if (kind === 'photo' || kind === 'photo-back') {
    b(paper, 21, 6, 85, 47)
    if (kind === 'photo') {
      b('#917659', 26, 10, 75, 35)
      b('#584d43', 48, 19, 33, 25)
      b('#be9e71', 51, 22, 27, 23)
      b(ink, 64, 25, 9, 16)
      b(paper, 55, 26, 7, 7)
      b('#be9e71', 59, 25, 5, 5)
      character(c, 79, 46, 'l')
      b('#7e483b', 73, 23, 22, 6)
    } else {
      b(fold, 27, 14, 69, 1)
      b(ink, 36, 24, 38, 3)
      b(ink, 36, 29, 28, 2)
      b('#9b5a4a', 72, 34, 21, 10)
      b(paper, 75, 37, 15, 4)
    }
  } else if (kind === 'tape' || kind === 'tape-back') {
    b(ink, 18, 13, 92, 39)
    b('#485a58', 22, 16, 84, 31)
    b(paper, 28, 19, 72, 17)
    b(kind === 'tape' ? '#a77a53' : '#945e66', 28, 19, 22, 17)
    b(ink, 54, 22, 39, 11)
    for (const x of [56, 83]) {
      b('#b5aa91', x, 24, 8, 7)
      b(ink, x + 2, 26, 4, 3)
    }
    b('#8a8a78', 47, 40, 39, 9)
    b(ink, 54, 46, 24, 3)
  } else if (kind === 'plate') {
    b(ink, 29, 12, 70, 41)
    b('#c29959', 32, 15, 64, 35)
    b('#e2ba71', 34, 17, 60, 2)
    for (const x of [37, 87]) b('#725836', x, 29, 4, 4)
    b(ink, 54, 22, 21, 23)
    b('#c29959', 59, 26, 11, 15)
  } else {
    b(paper, 26, 8, 76, 44)
    b(fold, 88, 8, 14, 12)
    b('#645747', 34, 16, 46, 3)
    for (let i = 0; i < 4; i++) b(fold, 34, 24 + i * 5, 55 - i * 4, 2)
    if (kind === 'key') {
      b('#a27a46', 78, 30, 12, 10)
      b(paper, 81, 33, 5, 4)
      b('#a27a46', 86, 35, 21, 4)
      b('#a27a46', 101, 38, 5, 6)
    } else if (kind === 'flyer') {
      b('#567168', 66, 26, 28, 20)
      for (let i = 0; i < 3; i++) b(paper, 70 + i * 7, 31, 4, 10)
    } else {
      b('#a76856', 80, 34, 13, 11)
      b(paper, 83, 37, 7, 4)
    }
  }
  return canvas
}
