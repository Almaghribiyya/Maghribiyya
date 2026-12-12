import { expect, test } from 'vitest'
import { door, ids, motor, route, segments } from '../src/world/map'

test('90 jalur antarpintu memakai ruas denah dan jembatan resmi', () => {
  let count = 0
  for (const from of ids)
    for (const to of ids) {
      if (from === to) continue
      const path = route(from, to)
      expect(path.at(0)).toEqual(door(from))
      expect(path.at(-1)).toEqual(door(to))
      for (const [i, a] of path.slice(0, -1).entries()) {
        const b = path[i + 1]!
        const same = (p: typeof a, q: typeof a) => p.x === q.x && p.y === q.y
        expect(
          segments.some((s) => (same(s.a, a) && same(s.b, b)) || (same(s.a, b) && same(s.b, a))),
        ).toBe(true)
        if (motor(a, b)) expect(a.y).toBe(14)
      }
      if (door(from).x < 26 !== door(to).x < 26) {
        expect(path).toContainEqual({ x: 26, y: 14 })
        expect(path).toContainEqual({ x: 29, y: 14 })
      }
      count++
    }
  expect(count).toBe(90)
})
