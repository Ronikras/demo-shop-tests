import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('cart is empty for another user after logout', async ({ page }) => {
  const cartLink = page.getByRole('link', { name: 'Cart' });

  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('button', { name: 'Add to cart: Camping Mug' }).click();
  await expect(cartLink).toHaveText('Cart 1');

  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();

  await page.getByRole('textbox', { name: 'E-mail' }).fill('bob@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('bob@demo.shop', { exact: true })).toBeVisible();

  await cartLink.click();
  await expect(page.getByText('Your cart is empty', { exact: true })).toBeVisible();
  await expect(cartLink).toHaveText('Cart 0');
});