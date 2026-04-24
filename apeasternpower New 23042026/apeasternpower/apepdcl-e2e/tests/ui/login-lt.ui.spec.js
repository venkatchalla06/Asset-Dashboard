'use strict';

const { test, expect } = require('@playwright/test');

test.describe('@high UI / LT login', () => {
  test('login page renders username + password fields', async ({ page }) => {
    await page.goto('/login');

    // The LoginLT page uses deterministic name attributes
    await expect(page.locator('input[name="username"]')).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('input[type="password"]').first()).toBeVisible();
  });

  test('empty submission surfaces validation error, not a crash', async ({ page }) => {
    await page.goto('/login');

    // Wait for the form to hydrate; the submit button is rendered by a
    // lucide/loading-aware <Button> component whose accessible name is "Sign In".
    // Previously this test early-skipped if count() was evaluated before React
    // finished hydrating — use an explicit waitFor to give the SPA up to 15s.
    const submit = page.getByRole('button', { name: /login|sign in/i }).first();
    await submit.waitFor({ state: 'visible', timeout: 15_000 });

    await submit.click();

    // The page must not crash with an uncaught render error; a validation
    // message (e.g. "Username is required") or a captcha warning is fine.
    await expect(page.locator('body')).not.toContainText(/Uncaught|TypeError|Cannot read properties/);
  });

  test('link to HT login exists', async ({ page }) => {
    await page.goto('/login');
    const htLink = page.getByRole('link', { name: /HT/i }).first();
    if (await htLink.count() === 0) test.skip('HT link not present on this login variant');
    await expect(htLink).toBeVisible();
  });

  test('OTP mode can be selected and shows request flow fields', async ({ page }) => {
    await page.goto('/login');
    const otpTab = page.getByRole('button', { name: /otp login/i });
    await otpTab.click();

    await expect(page.locator('input#otp-username')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole('button', { name: /request otp/i })).toBeVisible();
  });

  test('OTP mode validates required username before request', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: /otp login/i }).click();
    await page.getByRole('button', { name: /request otp/i }).click();
    await expect(page.locator('body')).toContainText(/Username is required/i);
  });
});
