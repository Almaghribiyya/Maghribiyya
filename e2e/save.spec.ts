import { test, expect, type Locator, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { begin, hit, visit } from './player'
const modal = (page: Page) => page.getByRole('dialog')
const control = (root: Page | Locator, name: string) =>
  root.getByRole('button', { name, exact: true })
async function returnHome(page: Page, touch: boolean) {
  const press = hit(touch)
  if (await modal(page).isVisible()) await press(control(modal(page), 'Tutup'))
  await press(control(page, 'Pengaturan'))
  await press(control(modal(page), 'Ke beranda'))
}
async function continueSlot(page: Page, touch: boolean, slot: string) {
  const press = hit(touch)
  await press(control(page, 'Lanjutkan'))
  const section = modal(page).locator('.saved-slot').filter({ hasText: slot })
  await press(control(section, 'Lanjutkan'))
}
test('M5 · slot terpisah, batal timpa, ekspor lintas konteks dan impor rusak', async ({
  page,
  browser,
  hasTouch,
}) => {
  test.setTimeout(75000)
  const press = hit(hasTouch)
  await begin(page, hasTouch, 'Ayu')
  await visit(page, hasTouch, 'Warung Bu Yati')
  await returnHome(page, hasTouch)
  await begin(page, hasTouch, 'Bimo', false)
  await returnHome(page, hasTouch)
  await begin(page, hasTouch, 'Cici', false)
  await returnHome(page, hasTouch)
  await begin(page, hasTouch, 'Dodi', false)
  await press(control(modal(page), 'Slot 2 · Bimo · 16.30'))
  await expect(modal(page)).toHaveAccessibleName('Ganti simpanan ini?')
  await press(control(modal(page), 'Batalkan'))
  await press(control(modal(page), 'Batalkan'))
  await press(control(page, 'Simpanan'))
  const saved = modal(page).locator('.saved-slot')
  await expect(saved).toHaveCount(3)
  await expect(saved.nth(1)).toContainText('Bimo')
  const waiting = page.waitForEvent('download')
  await press(control(saved.first(), 'Ekspor JSON'))
  const download = await waiting
  const buffer = await readFile((await download.path())!)
  await modal(page)
    .getByLabel('Pilih berkas simpanan')
    .setInputFiles({ name: 'rusak.json', mimeType: 'application/json', buffer: Buffer.from('{') })
  await expect(modal(page)).toContainText('Isi slot tetap tersimpan')
  await expect(saved.nth(1)).toContainText('Bimo')
  const newContext = await browser.newContext({
    baseURL: 'http://127.0.0.1:4173',
    reducedMotion: 'reduce',
  })
  try {
    const target = await newContext.newPage()
    await target.goto('/')
    await control(target, 'Simpanan').click()
    await modal(target)
      .getByLabel('Pilih berkas simpanan')
      .setInputFiles({ name: 'simpan.json', mimeType: 'application/json', buffer })
    await control(modal(target), 'Slot 3 · Kosong').click()
    await control(modal(target), 'Impor ke slot ini').click()
    await expect(modal(target)).toContainText('Slot 3 · Ayu')
    await control(modal(target).locator('.saved-slot').last(), 'Lanjutkan').click()
    await expect(modal(target)).toHaveAccessibleName('Warung Bu Yati')
  } finally {
    await newContext.close()
  }
  await press(control(modal(page), 'Tutup'))
  await continueSlot(page, hasTouch, 'Slot 2 · Bimo')
  await press(control(page, 'Pengaturan'))
  await hit(hasTouch)(modal(page).getByLabel('Grafis ringan'))
  await press(control(modal(page), 'Ke beranda'))
  await continueSlot(page, hasTouch, 'Slot 3 · Cici')
  await press(control(page, 'Pengaturan'))
  await expect(modal(page).getByLabel('Grafis ringan')).toBeChecked()
})
test('M5 · mode memori saat penyimpanan ditolak dan ekspor tersedia', async ({
  page,
  hasTouch,
}) => {
  await page.addInitScript(() => {
    const deny = () => {
      throw new DOMException('Penyimpanan ditolak', 'QuotaExceededError')
    }
    Object.defineProperty(Storage.prototype, 'setItem', { value: deny })
    Object.defineProperty(Storage.prototype, 'getItem', { value: deny })
  })
  await begin(page, hasTouch)
  await expect(page.getByRole('status')).toContainText(
    'Progres tersedia selama halaman ini terbuka',
  )
  await visit(page, hasTouch, 'Warung Bu Yati')
  await returnHome(page, hasTouch)
  await continueSlot(page, hasTouch, 'Slot 1 · Rara')
  await expect(modal(page)).toHaveAccessibleName('Warung Bu Yati')
  await hit(hasTouch)(control(modal(page), 'Tutup'))
  await hit(hasTouch)(control(page, 'Pengaturan'))
  const waiting = page.waitForEvent('download')
  await hit(hasTouch)(control(modal(page), 'Ekspor JSON'))
  expect((await waiting).suggestedFilename()).toBe('salah-alamat-slot.json')
})

test('Revisi · simpanan versi 1 lanjut dari kaset, lalu dapat diekspor dan diimpor lagi', async ({
  page,
  hasTouch,
}) => {
  test.setTimeout(65000)
  const oldSave = {
    version: 1,
    id: 'progres-versi-awal',
    name: 'Ayu',
    avatar: 'p',
    place: 'studio',
    step: 3,
    errors: 1,
    errorsByPuzzle: [0, 0, 1, 0, 0],
    firstReply: 'buru',
    reply: 'dengar',
    interviews: ['yati', 'darma', 'wiryo'],
    proofs: ['b1', 'b2', 'b3'],
    photo: true,
    sideB: false,
    visits: ['yati:sore', 'darma:sore', 'wiryo:sore'],
    personalSeen: false,
    activeMs: 90000,
    decision: null,
  }
  const press = hit(hasTouch)
  const dialog = modal(page)
  async function importSave(buffer: Buffer, slot: number) {
    await press(control(page, 'Simpanan'))
    await dialog.getByLabel('Pilih berkas simpanan').setInputFiles({
      name: 'perjalanan.json',
      mimeType: 'application/json',
      buffer,
    })
    await press(control(dialog, `Slot ${slot} · Kosong`))
    await press(control(dialog, 'Impor ke slot ini'))
    await expect(dialog).toContainText('Simpanan berhasil diimpor')
    await press(control(dialog, 'Tutup'))
  }
  await page.goto('/')
  await importSave(Buffer.from(JSON.stringify(oldSave)), 1)
  await continueSlot(page, hasTouch, 'Slot 1 · Ayu')
  await expect(dialog).toHaveAccessibleName('Studio Radio Maghrib FM')
  await press(control(dialog, 'Cocokkan bunyi dengan jadwal siaran'))
  await press(control(dialog, '17.30'))
  await press(control(dialog, 'Konfirmasi jawaban'))
  await expect(dialog).toHaveAccessibleName('Catatan Nisa di belakang jadwal')
  await press(control(dialog, 'Lanjutkan'))
  await page.reload()
  await continueSlot(page, hasTouch, 'Slot 1 · Ayu')
  await expect(page.locator('.game-bar time')).toHaveText('18.15')
  await expect(dialog).toHaveAccessibleName('Studio Radio Maghrib FM')
  await press(control(dialog, 'Kaset dari paket'))
  await press(control(dialog, 'Balik kaset ke sisi B'))
  await returnHome(page, hasTouch)
  await press(control(page, 'Simpanan'))
  const waiting = page.waitForEvent('download')
  await press(control(dialog.locator('.saved-slot').first(), 'Ekspor JSON'))
  const buffer = await readFile((await (await waiting).path())!)
  expect(JSON.parse(buffer.toString())).toMatchObject({
    ...oldSave,
    step: 4,
    proofs: ['b1', 'b2', 'b3', 'b4'],
    sideB: true,
    activeMs: expect.any(Number),
  })
  await press(control(dialog, 'Tutup'))
  await importSave(buffer, 2)
  await continueSlot(page, hasTouch, 'Slot 2 · Ayu')
  await press(control(dialog, 'Kaset dari paket'))
  await expect(dialog).toContainText('Pesan di sisi B kaset')
})
