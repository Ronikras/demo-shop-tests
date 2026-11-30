import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('discount code can be applied only once', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('bob@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.getByRole('button', { name: 'Add to cart: Water Bottle' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  const total = page.getByTestId('total');

  await page.getByRole('textbox', { name: 'Discount code' }).fill('SAVE10');
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByText('Code applied', { exact: true })).toBeVisible();
  const totalAfterFirst = await total.textContent();

  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByText('Code already applied', { exact: true })).toBeVisible();
  await expect(total).toHaveText(totalAfterFirst!);
});