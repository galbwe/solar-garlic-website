import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  const response = await page.goto('/', {
    waitUntil: 'networkidle',
  });

  expect(response?.status()).toBe(200);
  
  await expect(page).toHaveTitle(/Solar Garlic/);
});

const viewports = [
  { width: 390, height: 844, file: 'armadillo-ranch-01-sm' },
  { width: 667, height: 375, file: 'armadillo-ranch-01.' },
  { width: 768, height: 1024, file: 'armadillo-ranch-01.' },
  { width: 1440, height: 900, file: 'armadillo-ranch-01.' },
  { width: 1920, height: 1080, file: 'armadillo-ranch-01.' },
];

for (const { width, height, file } of viewports) {
  test(`hero image fills a ${width}x${height} viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');

    const image = page.getByAltText('Solar Garlic on stage');
    await expect(image).toHaveCSS('object-fit', 'cover');
    expect(await image.boundingBox()).toEqual({ x: 0, y: 0, width, height });
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.currentSrc))
      .toContain(file);
  });
}
