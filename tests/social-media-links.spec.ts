import { test, expect } from '@playwright/test';

const INSTAGRAM_URL = 'https://www.instagram.com/solar_garlic_band/';
const FACEBOOK_URL = 'https://www.facebook.com/people/Solar-Garlic-Band/61557279204594/?mibextid=kFxxJD';
const SPOTIFY_URL = 'https://open.spotify.com/artist/4IZR8YGNefRlQcGTA0w8FU?si=IHxNK8jFSqmwY8JlwizKQQ';

test.describe('Social Media Links in Navigation', () => {
  test('should have Instagram link in the nav that opens in a new tab', async ({
    page,
    context,
  }) => {
    // Navigate to the homepage
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Find the Instagram link
    const instagramLink = page.locator('a[href="' + INSTAGRAM_URL + '"]');

    // Verify the link exists
    await expect(instagramLink).toBeVisible();

    // Verify it has the correct href attribute
    await expect(instagramLink).toHaveAttribute('href', INSTAGRAM_URL);

    // Verify it opens in a new tab (target="_blank")
    await expect(instagramLink).toHaveAttribute('target', '_blank');
  });

  test('should have Facebook link in the nav that opens in a new tab', async ({
    page,
    context,
  }) => {
    // Navigate to the homepage
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Find the Facebook link
    const facebookLink = page.locator('a[href="' + FACEBOOK_URL + '"]');

    // Verify the link exists
    await expect(facebookLink).toBeVisible();

    // Verify it has the correct href attribute
    await expect(facebookLink).toHaveAttribute('href', FACEBOOK_URL);

    // Verify it opens in a new tab (target="_blank")
    await expect(facebookLink).toHaveAttribute('target', '_blank');
  });

  test('should have Spotify link in the nav that opens in a new tab', async ({
    page,
    context,
  }) => {
    // Navigate to the homepage
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Find the Spotify link
    const spotifyLink = page.locator('a[href="' + SPOTIFY_URL + '"]');

    // Verify the link exists
    await expect(spotifyLink).toBeVisible();

    // Verify it has the correct href attribute
    await expect(spotifyLink).toHaveAttribute('href', SPOTIFY_URL);

    // Verify it opens in a new tab (target="_blank")
    await expect(spotifyLink).toHaveAttribute('target', '_blank');
  });

  test('should display social media links in the desktop nav', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 1024 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const instagramLink = page.locator('a[href="' + INSTAGRAM_URL + '"]');
    const facebookLink = page.locator('a[href="' + FACEBOOK_URL + '"]');

    await expect(instagramLink).toBeVisible();
    await expect(facebookLink).toBeVisible();
  });
});

for (const { name, width, height } of [
  { name: 'mobile', width: 375, height: 740 },
  { name: 'tablet', width: 800, height: 800 },
  { name: 'desktop', width: 1280, height: 800 },
]) {
  test.describe(`Social links on ${name}`, () => {
    test.use({ viewport: { width, height } });

    test('are visible with a hit area of at least 44x44px', async ({ page }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      if (width < 1024) {
        await page.getByAltText('Hamburger icon').click();
      }

      // The desktop and mobile navs both render the links; one is hidden.
      const spotifyLink = page
        .locator('a[href="' + SPOTIFY_URL + '"]')
        .filter({ visible: true });
      await expect(spotifyLink).toHaveCount(1);
      const box = await spotifyLink.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    });
  });
}
