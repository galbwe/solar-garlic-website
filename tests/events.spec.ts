import { test, expect } from '@playwright/test';

const PAGE = '/events'

test('events page loads', async ({ page }) => {
  const response = await page.goto(PAGE, {
    waitUntil: 'networkidle',
  });

  expect(response?.status()).toBe(200);
});

test('events page lists past shows linking to videos', async ({ page }) => {
  await page.goto(PAGE);

  const pastShows = page.getByRole('region', { name: 'Past shows' });
  await expect(pastShows).toBeVisible();
  await expect(pastShows.getByRole('listitem').first()).toBeVisible();
  await expect(
    pastShows.getByRole('link', { name: /watch the set/i }).first(),
  ).toHaveAttribute('href', '/videos');
});
