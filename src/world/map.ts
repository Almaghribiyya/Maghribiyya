import data from './places.json'

export const ids = [
  'pos',
  'warung',
  'biru',
  'bengkel',
  'rt',
  'hijau',
  'studio',
  'ronda',
  'foto',
  'tua',
] as const
export type Place = (typeof ids)[number]
export type Point = { x: number; y: number }
export const tile = 16
export const width = 40 * tile
export const height = 26 * tile
const placeSet = new Set<string>(ids)
const isPlace = (id: unknown): id is Place => typeof id === 'string' && placeSet.has(id)
export const places = new Map<Place, Point>()
for (const [id, x, y] of data) {
  if (!isPlace(id) || places.has(id) || typeof x !== 'number' || typeof y !== 'number') {
    throw new Error('Denah memiliki pintu yang tidak sah')
  }
  places.set(id, { x, y })
}
if (places.size !== 10) throw new Error('Denah harus memiliki sepuluh pintu')
export const door = (id: Place) => places.get(id)!

const roads: Point[][] = [
  [
    { x: 3, y: 14 },
    { x: 10, y: 14 },
    { x: 19, y: 14 },
    { x: 26, y: 14 },
    { x: 29, y: 14 },
    { x: 34, y: 14 },
  ],
  [door('rt'), door('hijau')],
  [door('ronda'), door('foto'), { x: 19, y: 22 }, door('tua')],
  [door('pos'), door('ronda')],
  [door('rt'), door('warung'), door('foto')],
  [door('hijau'), door('biru'), { x: 19, y: 22 }],
  [door('studio'), door('bengkel')],
]
const key = ({ x, y }: Point) => x + ',' + y
const distance = (a: Point, b: Point) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y)
export const segments = roads.flatMap((road) => road.slice(1).map((b, i) => ({ a: road[i]!, b })))
const neighbors = new Map<string, Point[]>()
for (const { a, b } of segments) {
  neighbors.set(key(a), [...(neighbors.get(key(a)) ?? []), b])
  neighbors.set(key(b), [...(neighbors.get(key(b)) ?? []), a])
}
export const motor = (a: Point, b: Point) => a.y === 14 && b.y === 14

const ifPlace = (from: Place | Point) => (typeof from === 'string' ? door(from) : from)

export function route(from: Place | Point, to: Place): Point[] {
  const start = ifPlace(from)
  const goal = key(door(to))
  const queue = [{ point: start, cost: 0, path: [start] }]
  const explored = new Set<string>()
  while (queue.length) {
    queue.sort((a, b) => b.cost - a.cost)
    const { point, cost, path } = queue.pop()!
    const id = key(point)
    if (id === goal) return path
    if (explored.has(id)) continue
    explored.add(id)
    for (const next of neighbors.get(id) ?? []) {
      if (!explored.has(key(next)))
        queue.push({ point: next, cost: cost + distance(point, next), path: [...path, next] })
    }
  }
  throw new Error('Pintu tidak terhubung')
}
