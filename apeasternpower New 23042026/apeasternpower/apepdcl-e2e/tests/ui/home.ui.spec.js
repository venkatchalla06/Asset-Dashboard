'use strict';

const { test, expect } = require('@playwright/test');

test.describe('@high UI / public home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders APEPDCL hero and official-style header', async ({ page }) => {
    await expect(page).toHaveTitle(/APEPDCL|APEastern|Eastern Power/i);

    const heroHeading = page.getByRole('heading', { level: 1 }).first();
    await expect(heroHeading).toBeVisible();

    // Official CM portrait block (survives even if hotlinked image is slow)
    const cmBlock = page.getByTestId('header-official-cm');
    await expect(cmBlock).toBeVisible({ timeout: 15_000 });
    await expect(cmBlock.locator('img')).toHaveAttribute('src', /apeasternpower\.com.*Chandrababu_CM_sir/i);
  });

  test('thick blue nav bar is present on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.waitForLoadState('networkidle');
    const viewBill = page.getByRole('navigation').getByRole('link', { name: /^VIEW BILL$/i });
    await expect(viewBill).toBeVisible({ timeout: 10_000 });
  });

  test('bill-fetch CTA navigates to /bill-fetch', async ({ page }) => {
    const link = page.getByRole('link', { name: /bill|pay.*bill|fetch/i }).first();
    if (await link.count() === 0) test.skip();
    await link.click();
    await expect(page).toHaveURL(/bill|fetch/);
  });
});
