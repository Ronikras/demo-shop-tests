import { test, expect, Page } from '@playwright/test';

async function prices(page: Page): Promise<number[]> {
  const texts = await page.getByText(/€$/).allTextContents();
  return texts.map((t) => parseFloat(t));
}

const isAscending = (p: number[]) => p.length > 1 && p.every((v, i) => i === 0 || p[i - 1] <= v);
const isDescending = (p: number[]) => p.length > 1 && p.every((v, i) => i === 0 || p[i - 1] >= v);

test.beforeEach(async ({ request }) => {
  const res = await request.post('/api/test/reset');
  expect(res.ok(), `reset failed with status ${res.status()}`).toBeTruthy();
});

test('sorting by price low to high orders prices numerically', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('alice@demo.shop');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();

  const sort = page.getByLabel('Sort by');

  await sort.selectOption('Price: high to low');
  await expect.poll(async () => isDescending(await prices(page))).toBe(true);

  await sort.selectOption('Price: low to high');
  await expect.poll(async () => isAscending(await prices(page))).toBe(true);
});