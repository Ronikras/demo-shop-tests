import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('setting quantity to 0 removes the item from the cart', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('button', { name: 'Add to cart: Notebook A5' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  const quantity = page.getByRole('textbox', { name: 'Quantity for Notebook A5' });
  const removeButton = page.getByRole('button', { name: 'Remove Notebook A5' });
  await expect(quantity).toHaveValue('1');
  await expect(removeButton).toBeVisible();

  await quantity.fill('0');

  await expect(removeButton).toBeHidden();
});