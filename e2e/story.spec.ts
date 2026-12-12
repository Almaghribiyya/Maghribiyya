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
  await press('Cocokkan alamat')
  for (let i = 0; i < errors; i++) await answer(page, touch, 'Bengkel Bang Ucup')
  if (errors >= 2) {
    await expect(page.getByRole('dialog')).toContainText('Kalau masih buntu')
    await press('Minta petunjuk')
    await press('Lihat petunjuk berikutnya')
    await expect(page.getByRole('dialog')).toContainText('lewati tenda Warung Bu Yati')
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
  await press('Tentukan tempat kerja Nisa')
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
  await press('Foto lama tahun 1998')
  await press('Balik foto')
  await expect(page.getByRole('dialog')).toContainText('No. 0, sebelum banjir.')
})

test('Revisi · kunjungan salah, tiga petunjuk, dan dialog yang dilewati', async ({
  page,
  hasTouch,
}) => {
  test.setTimeout(65000)
  const press = pressNamed(page, hasTouch)
  const hitControl = hit(hasTouch)
  const modal = page.getByRole('dialog')
  const goal = page.locator('.journey-status')
  await begin(page, hasTouch)
  await expect(goal).toContainText('Tanya Bu Yati')
  await visit(page, hasTouch, 'Warung Bu Yati')
  await press('Bicara dengan Bu Yati')
  await press('Sebentar, Bu. Patokannya dari arah mana?')
  await press('Lanjutkan')
  await visit(page, hasTouch, 'Bengkel Bang Ucup')
  await expect(modal).toContainText('Bengkel ada setelah jembatan')
  await press('Cocokkan alamat')
  await hitControl(modal.getByText('Baca lagi resi dan patokan', { exact: true }))
  await expect(modal.getByText('Rumah biru di jalan utama', { exact: false })).toBeVisible()
  await answer(page, hasTouch, 'Bengkel Bang Ucup')
  await expect(modal).toContainText('masih sebelum jembatan')
  await press('Minta petunjuk')
  await press('Lihat petunjuk berikutnya')
  await press('Lihat petunjuk berikutnya')
  await expect(modal).toContainText('Cocokkan rumah itu dengan pilihanmu')
  await expect(modal.getByRole('button', { name: 'Konfirmasi jawaban' })).toBeDisabled()
  await visit(page, hasTouch, 'Rumah biru No. 6')
  await press('Cocokkan alamat')
  await expect(modal).toContainText('Cocokkan rumah itu dengan pilihanmu')
  await answer(page, hasTouch, 'Rumah biru No. 6')
  await expect(modal).toContainText('Nisa sudah menyerahkan kuncinya')
  await press('Lanjutkan')
  await expect(goal).toContainText('0/3')
  await visit(page, hasTouch, 'Rumah Pak RT')
  await press('Bicara dengan Pak Darma')
  await press('Tutup')
  await expect(goal).toContainText('1/3')
  await hitControl(page.getByRole('button', { name: 'Buku saku' }))
  await expect(modal).toContainText('Dia bertugas di studio baru Radio Maghrib FM')
  await expect(modal).toContainText('Belum ditanya · Rumah bergenteng hijau')
  await press('Bukti')
  await expect(modal).toContainText('Kuitansi kunci No. 6')
  await expect(modal).toContainText('6 November 2003')
  await interviews(page, hasTouch)
  await expect(goal).toContainText('Temui Nisa di studio baru')
})

test('Revisi · tujuan, buku dan pilihan dapat dipakai di lima ukuran HP', async ({
  page,
  hasTouch,
}, info) => {
  test.skip(info.project.name !== 'android', 'Lima ukuran diuji dengan satu konteks sentuh.')
  test.setTimeout(65000)
  const press = pressNamed(page, hasTouch)
  const hitControl = hit(hasTouch)
  const modal = page.getByRole('dialog')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  await begin(page, hasTouch)
  await visit(page, hasTouch, 'Warung Bu Yati')
  await press('Bicara dengan Bu Yati')
  await press('Sebentar, Bu. Patokannya dari arah mana?')
  await press('Lanjutkan')
  for (const [width, height] of [
    [320, 568],
    [360, 800],
    [390, 844],
    [412, 915],
    [740, 360],
  ]) {
    await page.setViewportSize({ width: width!, height: height! })
    await press('Cocokkan alamat')
    await expect(modal).toHaveAccessibleName('Rumah mana yang cocok dengan alamat di resi?')
    expect(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
    await press('Rumah biru No. 6')
    const confirm = modal.getByRole('button', { name: 'Konfirmasi jawaban' })
    await expect(confirm).toBeEnabled()
    await confirm.scrollIntoViewIfNeeded()
    await expect(confirm).toBeInViewport({ ratio: 1 })
    await press('Kembali ke tempat')
    await press('Tutup')
    await expect(page.locator('.active-goal')).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await hitControl(page.getByRole('button', { name: 'Buku saku' }))
    await press('Kiriman')
    await expect(modal).toContainText('Alamat masih dicari')
    expect(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
    if (width === 320 || width === 740)
      await info.attach('buku-' + width, {
        body: await page.screenshot({ path: info.outputPath('buku-' + width + '.png') }),
        contentType: 'image/png',
      })
    await visit(page, hasTouch, 'Warung Bu Yati')
  }
  await press('Cocokkan alamat')
  await answer(page, hasTouch, 'Rumah biru No. 6')
  await expect(modal).toHaveAccessibleName('Kuitansi kunci No. 6')
})

async function evening(page: Page, touch: boolean, wrong = 0) {
  const press = pressNamed(page, touch)
  await visit(page, touch, 'Studio Radio Maghrib FM')
  await press('Radio di studio')
  const modal = page.getByRole('dialog')
  await expect(modal).toContainText('untuk mencoba frekuensi')
  await expect(modal.getByText('Angka terakhir di cetakan luntur', { exact: false })).toBeHidden()
  await hit(touch)(modal.getByText('Baca selebaran Pak RT', { exact: true }))
  await expect(modal.getByText('Angka terakhir di cetakan luntur', { exact: false })).toBeVisible()
  await expect(modal.getByText('kurir bernama Rara', { exact: false })).toHaveCount(0)
  await press('96.7')
  await expect(page.getByRole('dialog')).toContainText('Jadwal pasar besok.')
  for (let i = 0; i < wrong; i++) await press('Konfirmasi frekuensi')
  await press('Frekuensi berikutnya')
  await press('Konfirmasi frekuensi')
  await expect(page.getByRole('dialog')).toContainText('kurir bernama Rara')
  await press('Lanjutkan')
  await visit(page, touch, 'Studio Radio Maghrib FM')
  await press('Cocokkan bunyi dengan jadwal siaran')
  await expect(modal).toContainText('Bunyi bel sepeda → tiga nada pendek → satu ketukan kayu')
  await press('Putar ulang pembuka')
  await expect(modal).toContainText('Suara mati')
  const match = modal
    .getByRole('row')
    .filter({ hasText: 'Bel sepeda, tiga nada pendek, satu ketukan kayu' })
  await expect(match).toHaveCount(1)
  await answer(page, touch, (await match.getByRole('cell').first().innerText()).trim())
  await press('Lanjutkan')
  await expect(page.locator('.game-bar time')).toHaveText('18.15')
  await expect(page.locator('.game-bar')).toContainText('Malam')
  await expect(page.locator('.active-goal')).toContainText('Bandingkan denah sore dan malam')
  await expect(
    page
      .getByRole('group', { name: 'Denah kampung' })
      .getByRole('button', { name: 'Rumah tua No. 0' }),
  ).toHaveCount(0)
}
async function discover(page: Page, touch: boolean) {
  const press = pressNamed(page, touch)
  await visit(page, touch, 'Rumah di ujung gang')
  await press('Cocokkan ciri studio lama')
  const modal = page.getByRole('dialog')
  await expect(modal).toContainText('lahan kosong berubah')
  await press('Denah sore')
  await expect(modal).toContainText(
    'gang di sebelah kanan bekas studio foto berakhir di lahan kosong',
  )
  await expect(modal.getByRole('button', { name: 'Denah sore' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await press('Denah malam')
  await expect(modal).toContainText('Kabut turun')
  await answer(page, touch, 'Rumah di ujung gang')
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
  await expect(page.getByRole('dialog')).toContainText('satu ketukan kayu')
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
      await press('Foto lama tahun 1998')
      await press('Balik foto')
    }
    await evening(page, hasTouch)
    if (route.side) {
      await visit(page, hasTouch, 'Studio Radio Maghrib FM')
      await press('Kaset dari paket')
      await press('Balik kaset ke sisi B')
      await expect(modal).toContainText('Tunjukkan foto lama itu pada Nisa')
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
    page.getByRole('dialog').getByRole('button', { name: 'Cocokkan alamat' }),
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
