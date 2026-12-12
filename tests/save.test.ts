import { expect, test } from 'vitest'
import { start } from '../src/core/journey'
import { decode, encode, maxSize } from '../src/core/save'

const run = start({ name: '<b>Rara</b>', avatar: 'p' }, 'test-run')
const good = encode(run)
test('alias HTML tetap teks dan versi simpanan dipulihkan', () => {
  expect(decode(good)).toEqual(run)
})
test.each([
  ['versi asing', { version: 7 }],
  ['tempat asing', { place: 'pasar' }],
  ['angka negatif', { errors: -1 }],
  ['bukti terlalu awal', { photo: true }],
  ['keputusan terlalu awal', { decision: 'retur' }],
  ['status mustahil', { step: 3 }],
  ['fase mustahil', { visits: ['yati:malam'] }],
  ['nama kosong', { name: '   ' }],
  ['nama terlalu panjang', { name: '💡'.repeat(13) }],
  ['bukti ganda', { proofs: ['b1', 'b1'] }],
  ['kesalahan puzzle mendatang', { errors: 1, errorsByPuzzle: [0, 1, 0, 0, 0] }],
  ['properti asing', { html: '<img>' }],
])('tolak %s', (_name, change) => {
  expect(decode(JSON.stringify({ ...JSON.parse(good), ...change }))).toBeNull()
})
test('tolak file kosong, rusak, dan terlalu besar', () => {
  for (const bad of ['', '{', good + ' '.repeat(maxSize)]) expect(decode(bad)).toBeNull()
})
