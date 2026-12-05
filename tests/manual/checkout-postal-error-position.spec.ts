import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('postal code error is shown under the postal code field', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('bob@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('button', { name: 'Add to cart: Monitor Stand' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByRole('textbox', { name: 'Full name' }).fill('Jan Novak');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('bob@demo.shop');
  await page.getByRole('textbox', { name: 'Street' }).fill('Main 1');
  await page.getByRole('textbox', { name: 'City' }).fill('Prague');
  const postal = page.getByRole('textbox', { name: 'Postal code' });
  await postal.fill('1234');
  await page.getByRole('button', { name: 'Place order' }).click();

  const error = page.getByText(/Enter a valid postal code/);
  await expect(error).toBeVisible();
  await expect(postal).toHaveAccessibleDescription(/Enter a valid postal code/);

  const fieldBox = await postal.boundingBox();
  const errorBox = await error.boundingBox();
  expect(errorBox!.y).toBeGreaterThanOrEqual(fieldBox!.y + fieldBox!.height);
});