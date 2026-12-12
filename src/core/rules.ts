// Aturan acuan cerita untuk integrasi ke antarmuka pada M2–M4.
export const keys = ['biru', 'studio', '101.3', '17.30', 'tua'] as const
export type Decision = 'serahkan' | 'selipkan' | 'retur'
export type Reply = 'dengar' | 'buru'
export type Ending = 'tepat' | 'salah' | 'kembali' | 'nol'
export interface Run {
  step: number
  errors: number
  reply: Reply
  photo: boolean
  sideB: boolean
}
export const newRun = (reply: Reply = 'dengar'): Run => ({
  step: 0,
  errors: 0,
  reply,
  photo: false,
  sideB: false,
})
export function phase(n: number): 'sore' | 'senja' | 'malam' {
  if (n < 2) return 'sore'
  if (n < 4) return 'senja'
  return 'malam'
}
export function answer(run: Run, value: string): Run {
  if (run.step >= keys.length) return run
  return value === keys[run.step]
    ? { ...run, step: run.step + 1 }
    : { ...run, errors: run.errors + 1 }
}
export function recover(run: Run, proof: 'photo' | 'sideB'): Run {
  if (run.step < (proof === 'photo' ? 2 : 4)) return run
  return { ...run, [proof]: true }
}
export function score(run: Run) {
  return Math.max(0, 20 * run.step - 5 * run.errors)
}
export function finale(run: Run, decision: Decision): Ending {
  if (run.step !== keys.length) throw new Error('Paket belum siap diserahkan')
  if (decision === 'retur') return 'kembali'
  if (decision === 'selipkan') return 'salah'
  return run.photo && run.sideB && run.reply === 'dengar' && run.errors <= 2 ? 'nol' : 'tepat'
}
