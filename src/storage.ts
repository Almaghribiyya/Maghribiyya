import { z } from 'zod'
import type { Ending } from './core/rules'
import type { Journey } from './core/journey'
import { decode, encode, readPrefs, slots, type Prefs, type Slot } from './core/save'

const historyKey = 'sa:v1:history'
const prefsKey = 'sa:v1:prefs'
const slotKey = (slot: Slot) => 'sa:v1:slot:' + slot
const ending = z.enum(['tepat', 'salah', 'kembali', 'nol'])
const historySchema = z.strictObject({
  count: z.number().int().nonnegative(),
  last: ending.nullable(),
  done: z.array(z.string()),
})
export type History = z.infer<typeof historySchema>

export class StorageService {
  private readonly memory = new Map<string, string | null>()
  ephemeral = false
  get(key: string) {
    if (this.memory.has(key)) return this.memory.get(key) ?? null
    try {
      return localStorage.getItem(key)
    } catch {
      this.ephemeral = true
      return null
    }
  }
  set(key: string, value: string | null) {
    try {
      if (value === null) localStorage.removeItem(key)
      else localStorage.setItem(key, value)
      this.memory.delete(key)
    } catch {
      this.memory.set(key, value)
      this.ephemeral = true
    }
  }
  read(slot: Slot) {
    return decode(this.get(slotKey(slot)))
  }
  list() {
    return slots.map((slot) => ({ slot, run: this.read(slot) }))
  }
  write(slot: Slot, run: Journey, replace = false) {
    if (!replace && this.read(slot)?.id !== run.id) return false
    this.set(slotKey(slot), encode(run))
    return true
  }
  prefs() {
    return readPrefs(this.get(prefsKey))
  }
  writePrefs(prefs: Prefs) {
    this.set(prefsKey, JSON.stringify(prefs))
  }
  history(): History {
    try {
      const result = historySchema.safeParse(JSON.parse(this.get(historyKey) ?? 'null'))
      if (result.success) return result.data
    } catch {
      /* damaged history is replaceable */
    }
    return { count: 0, last: null, done: [] }
  }
  complete(id: string, ending: Ending) {
    const history = this.history()
    if (history.done.includes(id)) return
    this.set(
      historyKey,
      JSON.stringify({ count: history.count + 1, last: ending, done: [...history.done, id] }),
    )
  }
  forgetHistory() {
    this.set(historyKey, JSON.stringify({ ...this.history(), count: 0, last: null }))
  }
}
