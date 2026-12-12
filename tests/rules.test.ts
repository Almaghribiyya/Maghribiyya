import { describe, it, expect } from 'vitest'
import { newRun, phase, answer, finale, score, recover, type Reply } from '../src/core/rules'
const route = ['biru', 'studio', '101.3', '17.30', 'tua']
function walk(mistakes: number, reply: Reply = 'dengar') {
  let state = newRun(reply)
  for (let i = 0; i < mistakes; i++) state = answer(state, 'keliru')
  return route.reduce(answer, state)
}
describe('Satu paket dari besok', () => {
  it('menolak akhir prematur dan bukti yang belum tersedia', () => {
    let run = newRun()
    for (const value of route) {
      expect(() => finale(run, 'retur')).toThrow()
      if (run.step < 2) expect(recover(run, 'photo').photo).toBe(false)
      if (run.step < 4) expect(recover(run, 'sideB').sideB).toBe(false)
      const after = answer(run, 'salah')
      expect(after.step).toBe(run.step)
      expect(after.errors).toBe(run.errors + 1)
      run = answer(run, value)
    }
    expect(run.step).toBe(5)
    expect(answer(run, 'tua')).toEqual(run)
    expect(score(run)).toBe(100)
  })
  it('mengikat jam pada progres', () => {
    expect([0, 1, 2, 3, 4, 5].map(phase)).toEqual([
      'sore',
      'sore',
      'senja',
      'senja',
      'malam',
      'malam',
    ])
  })
  it('menerima satu jalur lengkap dengan dua bukti dan dua kesalahan', () => {
    const run = recover(recover(walk(2), 'sideB'), 'photo')
    expect(score(run)).toBe(90)
    expect(finale(run, 'serahkan')).toBe('nol')
    expect(finale(run, 'retur')).toBe('kembali')
    expect(finale(run, 'selipkan')).toBe('salah')
  })
  it('tidak mengunci rute biasa meski sering keliru', () => {
    const run = walk(100)
    expect(score(run)).toBe(0)
    expect(finale(run, 'serahkan')).toBe('tepat')
  })
  it('menguji 96 kombinasi pilihan, bukti, kesalahan, dan keputusan akhir', () => {
    const count = { nol: 0, tepat: 0, salah: 0, kembali: 0 }
    for (const reply of ['dengar', 'buru'] as const)
      for (const mistakes of [0, 2, 3, 21])
        for (const photo of [true, false])
          for (const sideB of [true, false])
            for (const decision of ['serahkan', 'retur', 'selipkan'] as const) {
              const run = { ...walk(mistakes, reply), photo, sideB }
              count[finale(run, decision)]++
            }
    expect(count).toEqual({ nol: 2, tepat: 30, salah: 32, kembali: 32 })
  })
})
