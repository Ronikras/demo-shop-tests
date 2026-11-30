import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('search finds products regardless of letter case', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.getByRole('searchbox', { name: 'Search products' }).fill('mug');

  await expect(page.getByRole('heading', { name: 'Chef Knife' })).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Ceramic Mug' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Camping Mug' })).toBeVisible();
});