import { test, expect } from '@playwright/test'
import { begin, hit, visit } from './player'
test('M1 · sentuh pintu, tinjau kiriman, dan pilih studio dengan keyboard', async ({
  page,
  hasTouch,
}) => {
  await begin(page, hasTouch)
  const press = hit(hasTouch)
  const warung = page
    .getByRole('group', { name: 'Denah kampung' })
    .getByRole('button', { name: 'Warung Bu Yati' })
  await press(warung)
  const modal = page.getByRole('dialog')
  await expect(modal).toHaveAccessibleName('Warung Bu Yati')
  await page.keyboard.press('Escape')
  await expect(warung).toBeFocused()
  await press(page.getByRole('button', { name: 'Buku saku' }))
  await expect(modal).toContainText('Tanya Bu Yati')
  await press(modal.getByRole('button', { name: 'Kiriman' }))
  await expect(modal).toContainText('Rara')
  await press(modal.getByRole('button', { name: 'Denah' }))
  const studio = modal.getByRole('button', { name: 'Studio Radio Maghrib FM' })
  await studio.focus()
  await page.keyboard.press('Enter')
  await expect(modal).toHaveAccessibleName('Studio Radio Maghrib FM')
  expect(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy()
})

test('M6 · tujuan terbaru saja yang membuka panel', async ({ page }, info) => {
  test.skip(
    info.project.name !== 'desktop',
    'Panel denah penuh desktop untuk simulasi tiga klik cepat.',
  )
  await begin(page, false)
  const destinations = page.getByRole('group', { name: 'Denah kampung' })
  for (const name of ['Studio Radio Maghrib FM', 'Rumah Pak RT', 'Warung Bu Yati']) {
    await destinations.getByRole('button', { name, exact: true }).click()
  }
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Warung Bu Yati')
})
test('M6 · 320 piksel, rotasi, teks 200 persen, dan fokus modal', async ({
  page,
  hasTouch,
}, info) => {
  test.skip(
    info.project.name !== 'android',
    'Uji 320 piksel dan rotasi memakai satu konteks sentuh.',
  )
  await page.setViewportSize({ width: 320, height: 568 })
  await begin(page, hasTouch)
  const open = page.getByRole('button', { name: 'Buku saku' })
  await hit(hasTouch)(open)
  await page.addStyleTag({ content: 'html { font-size:200% }' })
  const dialog = page.getByRole('dialog')
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy()
  await page.setViewportSize({ width: 740, height: 360 })
  const close = dialog.getByRole('button', { name: 'Tutup', exact: true })
  await expect(close).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
})
test('M6 · kegagalan audio masih memberi status tertulis', async ({ page, hasTouch }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'AudioContext', {
      value: class {
        constructor() {
          throw new Error('Audio tidak tersedia')
        }
      },
    })
  })
  await begin(page, hasTouch)
  const press = hit(hasTouch)
  await press(page.getByRole('button', { name: 'Pengaturan' }))
  await press(page.getByRole('button', { name: 'Nyalakan suara' }))
  await expect(
    page.getByText('Audio tidak tersedia di peramban ini. Semua petunjuk dapat dibaca.'),
  ).toBeVisible()
})

test('M6 · perjalanan tetap selesai ketika frame terlambat', async ({ page, hasTouch }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    window.requestAnimationFrame = (callback) =>
      window.setTimeout(() => callback(performance.now()), 180)
    window.cancelAnimationFrame = (handle) => window.clearTimeout(handle)
  })
  await begin(page, hasTouch)
  await visit(page, hasTouch, 'Studio Radio Maghrib FM')
  await visit(page, hasTouch, 'Lahan kosong')
})
