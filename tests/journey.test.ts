import { expect, test } from 'vitest'
import { dispatch, start, type Journey, type Witness } from '../src/core/journey'
import { phase } from '../src/core/rules'
const order: Witness[][] = [
  ['yati', 'darma', 'wiryo'],
  ['yati', 'wiryo', 'darma'],
  ['darma', 'yati', 'wiryo'],
  ['darma', 'wiryo', 'yati'],
  ['wiryo', 'yati', 'darma'],
  ['wiryo', 'darma', 'yati'],
]
const base = () =>
  dispatch(start({ name: 'Rara', avatar: 'p' }, 'run'), { type: 'arrive', place: 'warung' })
const p1 = (run: Journey, value = 'biru') => dispatch(run, { type: 'answer', puzzle: 0, value })
const talk = (run: Journey, person: Witness) =>
  dispatch(run, { type: 'talk', person, phase: 'sore' })
test.each(order)('P2 · %s, %s, %s', (...witnesses) => {
  let run = p1(dispatch(base(), { type: 'reply', reply: 'dengar' }))
  const submit = () => dispatch(run, { type: 'answer', puzzle: 1, value: 'studio' })
  for (const person of witnesses) {
    expect(submit()).toBe(run)
    run = talk(run, person)
    expect(talk(run, person)).toBe(run)
  }
  expect(phase(submit().step)).toBe('senja')
})
test('P1 mewajibkan pilihan, menjaga respons pertama, dan pulih setelah dua kesalahan', () => {
  let run = base()
  expect(p1(run)).toBe(run)
  run = dispatch(run, { type: 'reply', reply: 'buru' })
  run = p1(p1(run, 'bengkel'), 'hijau')
  run = dispatch(run, { type: 'reply', reply: 'dengar' })
  expect(run.firstReply).toBe('buru')
  expect(run.reply).toBe('dengar')
  expect(p1(run)).toMatchObject({ step: 1, errors: 2, errorsByPuzzle: [2, 0, 0, 0, 0] })
})

test('P1 dapat dijawab dari lokasi kandidat setelah mendapat patokan Yati', () => {
  const house = (run: Journey) => dispatch(run, { type: 'arrive', place: 'biru' })
  const uninformed = house(base())
  expect(p1(uninformed)).toBe(uninformed)

  const informed = dispatch(base(), { type: 'reply', reply: 'dengar' })
  const wrongDoor = dispatch(informed, { type: 'arrive', place: 'bengkel' })
  expect(wrongDoor.errors).toBe(0)
  const retry = p1(wrongDoor, 'bengkel')
  expect(retry).toMatchObject({ step: 0, errors: 1 })
  expect(p1(house(retry))).toMatchObject({ step: 1, errors: 1, place: 'biru' })
})
