import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('subtotal is shown with exactly two decimals', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('bob@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('button', { name: 'Add to cart: Ergonomic Mouse' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  const quantity = page.getByRole('textbox', { name: 'Quantity for Ergonomic Mouse' });
  await expect(quantity).toHaveValue('1');
  await quantity.fill('3');
  await expect(page.getByRole('link', { name: 'Cart' })).toHaveText('Cart 3');

  await expect(page.getByTestId('subtotal')).toHaveText(/^\d+\.\d{2}\s€$/);
});