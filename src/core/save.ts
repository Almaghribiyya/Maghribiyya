import { z } from 'zod'
import { ids } from '../world/map'
import { people } from '../world/pixels'
import { keys } from './rules'
import type { Journey } from './journey'

export const maxSize = 64 * 1024
export const slots = [1, 2, 3] as const
export type Slot = (typeof slots)[number]
const natural = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER)
const reply = z.enum(['dengar', 'buru'])
const storyProofs = ['b1', 'b2', 'b3', 'b4', 'b5'] as const
const moments = ['sore', 'senja', 'malam'] as const
const visitValues = people.flatMap((person) => moments.map((phase) => person + ':' + phase))
const journeySchema = z
  .strictObject({
    version: z.literal(1),
    id: z.string().regex(/^[a-zA-Z0-9-]{1,80}$/),
    name: z
      .string()
      .refine((name) => name.length >= 1 && name.length <= 24 && name.trim() === name),
    avatar: z.enum(['l', 'p']),
    place: z.enum(ids),
    step: natural.max(keys.length),
    errors: natural,
    errorsByPuzzle: z.tuple([natural, natural, natural, natural, natural]),
    firstReply: reply.nullable(),
    reply,
    interviews: z.array(z.enum(['yati', 'darma', 'wiryo'])).max(3),
    proofs: z.array(z.enum(storyProofs)).max(5),
    photo: z.boolean(),
    sideB: z.boolean(),
    visits: z.array(z.enum(visitValues)).max(21),
    personalSeen: z.boolean(),
    activeMs: natural,
    decision: z.enum(['serahkan', 'selipkan', 'retur']).nullable(),
  })
  .refine((run) => {
    const validVisit = (visit: string) => !visit.endsWith(':malam') || run.step >= 4
    return (
      run.errors === run.errorsByPuzzle.reduce((total, n) => total + n, 0) &&
      !run.errorsByPuzzle.some((n, i) => i > run.step && n > 0) &&
      (run.firstReply !== null || (run.step === 0 && run.errors === 0 && run.reply === 'dengar')) &&
      (run.firstReply !== 'dengar' || run.reply === 'dengar') &&
      (run.firstReply === null || run.visits.includes('yati:sore')) &&
      new Set(run.interviews).size === run.interviews.length &&
      run.interviews.every((person) => run.visits.includes(person + ':sore')) &&
      (run.step >= 2
        ? run.interviews.length === 3
        : run.step === 1 || run.interviews.length === 0) &&
      run.proofs.length === run.step &&
      run.proofs.every((proof, i) => proof === storyProofs[i]) &&
      (!run.photo || run.step >= 2) &&
      (!run.sideB || run.step >= 4) &&
      (!run.personalSeen || run.step >= 4) &&
      new Set(run.visits).size === run.visits.length &&
      run.visits.every(validVisit) &&
      (run.step >= 2 || run.visits.every((visit) => visit.endsWith(':sore'))) &&
      (!run.decision || (run.step === 5 && run.place === 'tua'))
    )
  })
const prefsSchema = z.strictObject({
  music: z.number().min(0).max(1),
  effects: z.number().min(0).max(1),
  text: z.enum(['instant', 'normal', 'slow']),
  light: z.boolean(),
  minimum: z.boolean(),
  personal: z.boolean(),
  audio: z.boolean(),
})
export type Prefs = z.infer<typeof prefsSchema>
export const defaults: Prefs = {
  music: 0.3,
  effects: 0.45,
  text: 'instant',
  light: false,
  minimum: false,
  personal: true,
  audio: false,
}
export const encode = (run: Journey) =>
  JSON.stringify({ ...run, proofs: storyProofs.slice(0, run.step) })
export function decode(text: string | null): Journey | null {
  if (text === null || text.length > maxSize || new TextEncoder().encode(text).byteLength > maxSize)
    return null
  try {
    const parsed = journeySchema.safeParse(JSON.parse(text))
    if (!parsed.success) return null
    const { proofs, ...run } = parsed.data
    return proofs.length === run.step ? run : null
  } catch {
    return null
  }
}
export function readPrefs(text: string | null): Prefs {
  try {
    const parsed = prefsSchema.safeParse(JSON.parse(text ?? 'null'))
    if (parsed.success) return parsed.data
  } catch {
    /* use device defaults */
  }
  return { ...defaults }
}
