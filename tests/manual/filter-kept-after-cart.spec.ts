import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('category filter is kept after visiting the cart', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.getByLabel('Category').selectOption('Kitchen');
  await page.getByRole('button', { name: 'Add to cart: Chef Knife' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('link', { name: 'Continue shopping' }).click();

  await expect(page.getByLabel('Category')).toHaveValue('Kitchen');
  await expect(page.getByRole('heading', { name: 'Daypack' })).toBeHidden();
});