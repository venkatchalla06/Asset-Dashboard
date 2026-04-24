'use strict';

const { test, expect } = require('@playwright/test');

test.describe('@high UI / outage status', () => {
  test('outage page renders filters and visual drill-down toggle', async ({ page }) => {
    await page.goto('/outages');
    await expect(page.getByRole('heading', { name: /Outage Management System/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Visual/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Table/i })).toBeVisible();
    await expect(page.getByText(/District Drill-down/i)).toBeVisible();
  });

  test('switching to visual mode shows district cards', async ({ page }) => {
    await page.goto('/outages');
    await page.getByRole('button', { name: /Visual/i }).click();
    await expect(page.getByText(/Feeders affected/i).first()).toBeVisible();
  });
});

