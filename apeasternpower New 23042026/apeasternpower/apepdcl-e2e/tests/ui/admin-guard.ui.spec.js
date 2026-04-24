'use strict';

const { test, expect } = require('@playwright/test');

test.describe('@high UI / admin route guard', () => {
  test('unauthenticated visit to /admin/services redirects to LT login', async ({ page }) => {
    await page.goto('/admin/services');
    await expect(page).toHaveURL(/\/login(\?.*)?$/);
  });

  test('unauthenticated visit to /admin overview redirects to LT login', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/login(\?.*)?$/);
  });
});
