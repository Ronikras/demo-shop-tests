import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('checkout rejects an e-mail without a top-level domain', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('bob@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.getByRole('button', { name: 'Add to cart: Water Bottle' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByRole('textbox', { name: 'Full name' }).fill('Jan Novak');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('user@domain');
  await page.getByRole('textbox', { name: 'Street' }).fill('Main 1');
  await page.getByRole('textbox', { name: 'City' }).fill('Prague');
  await page.getByRole('textbox', { name: 'Postal code' }).fill('16000');
  await page.getByRole('button', { name: 'Place order' }).click();

  await expect(page.getByText('Enter a valid e-mail address', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Place order' })).toBeVisible();
});