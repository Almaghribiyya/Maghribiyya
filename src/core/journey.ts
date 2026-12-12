import { answer, keys, newRun, recover, type Decision, type Reply, type Run } from './rules'
import type { Place } from '../world/map'
import type { Avatar, Person } from '../world/pixels'

export const witnesses = ['yati', 'darma', 'wiryo'] as const
export type Witness = (typeof witnesses)[number]
export type Profile = { name: string; avatar: Avatar }
export type Journey = Run &
  Profile & {
    version: 1
    id: string
    place: Place
    errorsByPuzzle: [number, number, number, number, number]
    firstReply: Reply | null
    interviews: Witness[]
    visits: string[]
    activeMs: number
    personalSeen: boolean
    decision: Decision | null
  }
export type Action =
  | { type: 'arrive'; place: Place }
  | { type: 'talk'; person: Person; phase: string }
  | { type: 'reply'; reply: Reply }
  | { type: 'answer'; puzzle: number; value: string }
  | { type: 'recover'; proof: 'photo' | 'sideB' }
  | { type: 'personal' }
  | { type: 'finish'; decision: Decision }

export function start(profile: Profile, id: string): Journey {
  return {
    ...newRun(),
    ...profile,
    version: 1,
    id,
    place: 'pos',
    errorsByPuzzle: [0, 0, 0, 0, 0],
    firstReply: null,
    interviews: [],
    visits: [],
    activeMs: 0,
    personalSeen: false,
    decision: null,
  }
}
export function canAnswer(run: Journey) {
  switch (run.step) {
    case 0:
      return run.firstReply !== null && ['warung', 'biru', 'hijau', 'bengkel'].includes(run.place)
    case 1:
      return (
        run.interviews.length === witnesses.length &&
        ['rt', 'warung', 'hijau', 'foto'].includes(run.place)
      )
    case 2:
    case 3:
      return run.place === 'studio'
    case 4:
      return run.place === 'tua'
    default:
      return false
  }
}
export function dispatch(run: Journey, action: Action): Journey {
  if (run.decision) return run
  switch (action.type) {
    case 'arrive':
      return run.place === action.place ? run : { ...run, place: action.place }
    case 'reply':
      if (run.place !== 'warung') return run
      return { ...run, reply: action.reply, firstReply: run.firstReply ?? action.reply }
    case 'talk': {
      const visit = action.person + ':' + action.phase
      const visits = run.visits.includes(visit) ? run.visits : [...run.visits, visit]
      const witness = witnesses.find((person) => person === action.person)
      const interviews =
        run.step === 1 && witness && !run.interviews.includes(witness)
          ? [...run.interviews, witness]
          : run.interviews
      return visits === run.visits && interviews === run.interviews
        ? run
        : { ...run, visits, interviews }
    }
    case 'answer': {
      if (action.puzzle !== run.step || !canAnswer(run)) return run
      const next = answer(run, action.value)
      const errorsByPuzzle: [number, number, number, number, number] = [...run.errorsByPuzzle]
      if (next.errors > run.errors) errorsByPuzzle[run.step as 0 | 1 | 2 | 3 | 4]++
      return { ...run, ...next, errorsByPuzzle }
    }
    case 'recover':
      if (
        (action.proof === 'photo' && run.place !== 'foto') ||
        (action.proof === 'sideB' && run.place !== 'studio')
      )
        return run
      return { ...run, ...recover(run, action.proof) }
    case 'personal':
      return run.step >= 4 && !run.personalSeen ? { ...run, personalSeen: true } : run
    case 'finish':
      return run.step === keys.length && run.place === 'tua'
        ? { ...run, decision: action.decision }
        : run
  }
}
