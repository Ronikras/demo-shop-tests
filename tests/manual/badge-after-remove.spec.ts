import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('cart badge decreases after removing an item', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('button', { name: 'Add to cart: Cutting Board' }).click();
  await page.getByRole('button', { name: 'Add to cart: Ergonomic Mouse' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  const cartLink = page.getByRole('link', { name: 'Cart' });
  await expect(cartLink).toHaveText('Cart 2');

  await page.getByRole('button', { name: 'Remove Cutting Board' }).click();
  await expect(page.getByRole('button', { name: 'Remove Cutting Board' })).toBeHidden();

  await expect(cartLink).toHaveText('Cart 1');
});