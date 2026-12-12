import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { begin, hit, visit } from './player'

const pressNamed = (page: Page, touch: boolean) => (name: string) =>
  hit(touch)(page.getByRole('dialog').getByRole('button', { name, exact: true }))
async function answer(page: Page, touch: boolean, value: string) {
  const press = pressNamed(page, touch)
  await press(value)
  await press('Konfirmasi jawaban')
}
async function prologue(page: Page, touch: boolean, buru = false, errors = 0) {
  await begin(page, touch)
  await visit(page, touch, 'Warung Bu Yati')
  const press = pressNamed(page, touch)
  await press('Bicara dengan Bu Yati')
  await press(buru ? 'Siap, Bu. Sudah hafal!' : 'Sebentar, Bu. Patokannya dari arah mana?')
  await press('Lanjutkan')
  await press('Tandai rumah sesuai resi hari ini')
  for (let i = 0; i < errors; i++) await answer(page, touch, 'Bengkel Bang Ucup')
  if (errors >= 2) {
    await press('Minta petunjuk')
    await press('Minta petunjuk')
    await expect(page.getByRole('dialog')).toContainText('setelah tenda garis dan sebelum sungai')
  }
  await answer(page, touch, 'Rumah biru No. 6')
  await press('Lanjutkan')
}
async function interviews(page: Page, touch: boolean, revise = false) {
  const press = pressNamed(page, touch)
  await visit(page, touch, 'Rumah Pak RT')
  await press('Bicara dengan Pak Darma')
  await visit(page, touch, 'Rumah bergenteng hijau')
  await press('Bicara dengan Mbah Wiryo')
  await visit(page, touch, 'Warung Bu Yati')
  await press('Bicara dengan Bu Yati')
  if (revise) {
    await press('Dengarkan Bu Yati sampai selesai')
    await press('Lanjutkan')
  } else await press('Kembali ke tempat')
  await press('Ke mana harus mencari Nisa untuk urusan siaran hari ini?')
  await answer(page, touch, 'Studio Radio Maghrib FM')
  await expect(page.locator('.game-bar time')).toHaveText('16.30')
  await press('Lanjutkan')
  await expect(page.locator('.game-bar time')).toHaveText('17.30')
}
test('M2 · dua kesalahan, bantuan, revisi Yati, dan foto setelah senja', async ({
  page,
  hasTouch,
}) => {
  await prologue(page, hasTouch, true, 2)
  await interviews(page, hasTouch, true)
  await visit(page, hasTouch, 'Bekas studio foto')
  const press = pressNamed(page, hasTouch)
  await press('Cetak kontak 1998')
  await press('Balik foto')
  await expect(page.getByRole('dialog')).toContainText('No. 0, sebelum banjir.')
})

async function evening(page: Page, touch: boolean, wrong = 0) {
  const press = pressNamed(page, touch)
  await visit(page, touch, 'Studio Radio Maghrib FM')
  await press('Pemutar Radio Maghrib FM')
  await press('96.7')
  await expect(page.getByRole('dialog')).toContainText('Jadwal pasar besok.')
  for (let i = 0; i < wrong; i++) await press('Kunci siaran')
  await press('Kanal berikutnya')
  await press('Kunci siaran')
  await expect(page.getByRole('dialog')).toContainText('kurir bernama Rara')
  await press('Lanjutkan')
  await visit(page, touch, 'Studio Radio Maghrib FM')
  await press('Pukul berapa rekaman dimulai?')
  await expect(page.getByRole('dialog')).toContainText('Satu ketuk kayu')
  await answer(page, touch, '17.30')
  await press('Lanjutkan')
  await expect(page.locator('.game-bar time')).toHaveText('18.15')
}
async function discover(page: Page, touch: boolean) {
  const press = pressNamed(page, touch)
  await visit(page, touch, 'Rumah tua No. 0')
  await press('Di mana studio lama pada denah malam?')
  await expect(page.getByRole('dialog')).toContainText('lahan kosong berubah')
  await answer(page, touch, 'Rumah tua No. 0')
  await press('Lanjutkan')
}
test('M3 · tiga fase, kanal dan transkrip dalam mode senyap', async ({ page, hasTouch }, info) => {
  test.setTimeout(65000)
  await prologue(page, hasTouch)
  await info.attach('denah-sore', {
    body: await page.screenshot({ path: info.outputPath('sore.png') }),
    contentType: 'image/png',
  })
  await interviews(page, hasTouch)
  await info.attach('denah-senja', {
    body: await page.screenshot({ path: info.outputPath('senja.png') }),
    contentType: 'image/png',
  })
  await evening(page, hasTouch, 2)
  await info.attach('denah-malam', {
    body: await page.screenshot({ path: info.outputPath('malam.png') }),
    contentType: 'image/png',
  })
  await discover(page, hasTouch)
  await hit(hasTouch)(page.getByRole('button', { name: 'Buku saku' }))
  const press = pressNamed(page, hasTouch)
  await press('Bukti')
  await expect(page.getByRole('dialog')).toContainText('Label kuningan No. 0')
  await expect(page.getByRole('dialog')).toContainText('Satu ketuk kayu')
})

for (const route of [
  {
    ending: 'Tepat Waktu',
    decision: 'Titipkan kepada Nisa',
    photo: true,
    side: false,
    errors: 0,
    score: '100',
  },
  {
    ending: 'Salah Alamat',
    decision: 'Selipkan di No. 6 sesuai alamat hari ini',
    photo: false,
    side: false,
    errors: 1,
    score: '95',
  },
  {
    ending: 'Kembali ke Pengirim',
    decision: 'Kembalikan kepada pengirim',
    photo: true,
    side: true,
    errors: 0,
    score: '100',
  },
  {
    ending: 'Resi Nomor Nol',
    decision: 'Titipkan kepada Nisa',
    photo: true,
    side: true,
    errors: 2,
    score: '90',
  },
  {
    ending: 'Tepat Waktu',
    decision: 'Titipkan kepada Nisa',
    photo: true,
    side: true,
    errors: 3,
    score: '85',
  },
]) {
  test('M4 · ' + route.ending + ' ' + route.score, async ({ page, hasTouch }) => {
    test.setTimeout(75000)
    const press = pressNamed(page, hasTouch)
    const modal = page.getByRole('dialog')
    await prologue(page, hasTouch, route.ending === 'Salah Alamat', route.errors)
    await interviews(page, hasTouch)
    if (route.photo) {
      await visit(page, hasTouch, 'Bekas studio foto')
      await press('Cetak kontak 1998')
      await press('Balik foto')
    }
    await evening(page, hasTouch)
    if (route.side) {
      await visit(page, hasTouch, 'Studio Radio Maghrib FM')
      await press('Pemutar dan arsip kaset')
      await press('Balik pita')
      await expect(modal).toContainText('Tunjukkan fotonya pada Nisa')
    }
    await discover(page, hasTouch)
    await visit(page, hasTouch, 'Rumah tua No. 0')
    await press('Ke mana paket ini harus pergi?')
    await press('Periksa lagi')
    await press('Kembali ke tempat')
    await press(route.decision)
    await press('Konfirmasi kiriman')
    await expect(modal).toHaveAccessibleName(route.ending)
    await expect(
      modal
        .locator('dt')
        .filter({ hasText: /^Skor$/ })
        .locator('xpath=following-sibling::dd[1]'),
    ).toHaveText(route.score)
    await hit(hasTouch)(modal.getByLabel('Samarkan nama pada PNG'))
    const download = page.waitForEvent('download')
    await press('Unduh resi PNG')
    const png = await download
    expect(png.suggestedFilename()).toBe('resi-MGE-071103-000.png')
    const bytes = await readFile((await png.path())!)
    expect([...bytes.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10])
    expect(bytes.readUInt32BE(16)).toBe(880)
    expect(bytes.readUInt32BE(20)).toBe(1160)
    await press('Mulai lagi')
    await expect(page.getByRole('heading', { name: 'Salah Alamat' })).toBeVisible()
    if (route.ending === 'Resi Nomor Nol') {
      await begin(page, hasTouch)
      await visit(page, hasTouch, 'Warung Bu Yati')
      await press('Bicara dengan Bu Yati')
      await expect(modal).toContainText('Lho, balik lagi?')
    }
  })
}

test('M5 · muat ulang di pintu yang sama sebelum dan sesudah senja', async ({ page, hasTouch }) => {
  test.setTimeout(65000)
  const press = hit(hasTouch)
  const resume = async () => {
    await page.reload()
    await press(page.getByRole('button', { name: 'Lanjutkan', exact: true }))
    await pressNamed(page, hasTouch)('Lanjutkan')
    await expect(page.getByRole('dialog')).toHaveAccessibleName('Warung Bu Yati')
  }
  await prologue(page, hasTouch, true, 1)
  await resume()
  await expect(page.locator('.game-bar time')).toHaveText('16.30')
  await interviews(page, hasTouch, true)
  await resume()
  await expect(page.locator('.game-bar time')).toHaveText('17.30')
  await expect(
    page.getByRole('dialog').getByRole('button', { name: 'Tandai rumah sesuai resi hari ini' }),
  ).toHaveCount(0)
})
test('M6 · judul malam pulih dan efek tab hanya sekali', async ({ page, hasTouch }) => {
  test.setTimeout(65000)
  await prologue(page, hasTouch)
  await interviews(page, hasTouch)
  await evening(page, hasTouch)
  const original = await page.title()
  const visibility = async () => {
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true })
      document.dispatchEvent(new Event('visibilitychange'))
      Object.defineProperty(document, 'hidden', { configurable: true, value: false })
      document.dispatchEvent(new Event('visibilitychange'))
    })
  }
  await visibility()
  await expect(page).toHaveTitle('Tadi ke mana?')
  await expect(page).toHaveTitle(original, { timeout: 6000 })
  await visibility()
  await expect(page).toHaveTitle(original)
  await hit(hasTouch)(page.getByRole('button', { name: 'Buku saku' }))
  await pressNamed(page, hasTouch)('Petunjuk')
  await expect(page.getByText('Ada yang mencarimu.', { exact: true })).toHaveCount(1)
})
