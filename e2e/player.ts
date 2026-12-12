import { expect, type Page, type Locator } from '@playwright/test'

export const hit = (touch: boolean) => (el: Locator) => (touch ? el.tap() : el.click())
export async function begin(page: Page, touch: boolean, name = 'Rara', navigate = true) {
  const press = hit(touch)
  if (navigate) await page.goto('/')
  await press(page.getByRole('button', { name: 'Periksa paket' }))
  await page.getByRole('textbox', { name: 'Nama panggilan' }).fill(name)
  await press(page.getByRole('button', { name: 'Baca resi' }))
  await press(page.getByRole('button', { name: 'Cari alamat' }))
}
export async function visit(page: Page, touch: boolean, name: string) {
  const press = hit(touch)
  const open = page.getByRole('dialog')
  if (await open.isVisible()) await press(open.getByRole('button', { name: 'Tutup', exact: true }))
  await press(page.getByRole('navigation').getByRole('button', { name: 'Denah' }))
  await press(open.getByRole('button', { name, exact: true }))
  await expect(open).toHaveAccessibleName(name)
  return open
}
