import { test, expect, type Page, type Locator } from '@playwright/test';

// The layout must be right in the server-rendered HTML, so run without JS.
test.use({ javaScriptEnabled: false });

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 740 },
  { name: 'tablet', width: 800, height: 800 },
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'wide', width: 2100, height: 1100 },
];

async function box(locator: Locator) {
  const result = await locator.boundingBox();
  expect(result).not.toBeNull();
  return result!;
}

const link = (page: Page, name: string) =>
  page.getByRole('link', { name, exact: true });

for (const { name, width, height } of VIEWPORTS) {
  test.describe(`layout without JS: ${name}`, () => {
    test.use({ viewport: { width, height } });

    const isDesktop = width >= 1024;

    test('nav matches the viewport', async ({ page }) => {
      await page.goto('/about');
      const hamburger = page.getByAltText('Hamburger icon');
      if (isDesktop) {
        await expect(link(page, 'Music')).toBeVisible();
        await expect(hamburger).toBeHidden();
      } else {
        await expect(hamburger).toBeVisible();
        await expect(link(page, 'Music')).toHaveCount(0);
      }
    });

    test('hero links and image match the viewport', async ({ page }) => {
      await page.goto('/');
      const links = page.locator('section').getByRole('link');
      await expect(links).toHaveCount(5);
      const first = await box(links.nth(0));
      const second = await box(links.nth(1));
      if (width >= 768) {
        expect(second.x).toBeGreaterThan(first.x);
      } else {
        expect(second.y).toBeGreaterThan(first.y);
      }

      const image = page.getByAltText(/Solar Garlic on stage/);
      await expect(image).toHaveCount(1);
      const expected =
        width >= 768 ? /armadillo-ranch-01\./ : /armadillo-ranch-01-sm\./;
      await expect
        .poll(() => image.evaluate((el: HTMLImageElement) => el.currentSrc))
        .toMatch(expected);
      expect(await box(image)).toEqual({ x: 0, y: 0, width, height });
    });

    test('about band photo is shown on desktop only', async ({ page }) => {
      await page.goto('/about');
      const photo = page.getByAltText('Solar Garlic at a rehearsal');
      await expect(photo).toHaveCount(1);
      await expect(photo).toBeVisible({ visible: isDesktop });
    });

    for (const route of ['/music', '/videos']) {
      test(`${route} list is placed beside or below the player`, async ({
        page,
      }) => {
        await page.goto(route);
        const list = page.locator('ul.accordion');
        await expect(list).toHaveCount(1);
        await expect(list).toBeVisible();
        const player =
          route === '/music'
            ? page.getByRole('button', { name: 'Play' })
            : page.locator('iframe');
        const listBox = await box(list);
        const playerBox = await box(player);
        if (isDesktop) {
          expect(listBox.x).toBe(0);
          expect(listBox.width).toBe(320);
          expect(playerBox.x).toBeGreaterThanOrEqual(320);
        } else {
          expect(listBox.width).toBe(width);
          expect(listBox.y).toBeGreaterThan(playerBox.y);
        }
      });
    }

    test('every page has the same visible heading', async ({ page }) => {
      const pages = [
        ['/about', 'About'],
        ['/contact', 'Contact'],
        ['/events', 'Events'],
        ['/music', 'Music'],
        ['/videos', 'Videos'],
        ['/success', 'Success!'],
      ];
      for (const [route, title] of pages) {
        await page.goto(route);
        const heading = page.getByRole('heading', { level: 1, name: title });
        await expect(heading, route).toBeVisible();
        await expect(heading, route).toHaveCSS('font-family', /Teko/);
        await expect(heading, route).toHaveCSS(
          'font-size',
          width >= 768 ? '96px' : '60px',
        );
      }
    });

    test('headings never skip a level', async ({ page }) => {
      for (const route of ['/about', '/contact', '/events', '/music', '/videos']) {
        await page.goto(route);
        const levels = await page
          .locator('h1, h2, h3, h4, h5, h6')
          .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
        expect(levels[0], route).toBe(1);
        levels.slice(1).forEach((level, i) => {
          expect(level, route).toBeGreaterThan(1);
          expect(level - levels[i], route).toBeLessThanOrEqual(1);
        });
      }
    });

    test('events list and photo share one width', async ({ page }) => {
      await page.goto('/events');
      const list = await box(page.getByTestId('events-list'));
      const photo = await box(
        page.getByAltText('Solar Garlic jamming at a rehearsal'),
      );
      expect(photo.width).toBeCloseTo(list.width, 0);
      if (isDesktop) {
        expect(photo.x).toBeGreaterThan(list.x + list.width);
        expect(photo.y).toBeCloseTo(list.y, 0);
      } else {
        expect(photo.x).toBeCloseTo(list.x, 0);
        expect(photo.y).toBeGreaterThan(list.y + list.height);
      }
    });
  });
}
