import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test("\"Return to cart\" on the checkout page opens the catalogue", async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await page.getByRole('button', { name: 'Add to cart: Ceramic Mug', exact: true }).click();
  await page.getByRole('link', { name: 'Cart 1', exact: true }).click();
  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
  await page.getByRole('link', { name: 'Return to cart', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your cart', exact: true })).toBeVisible();
  await expect(page.getByRole('rowheader', { name: 'Ceramic Mug', exact: true })).toBeVisible();
});
