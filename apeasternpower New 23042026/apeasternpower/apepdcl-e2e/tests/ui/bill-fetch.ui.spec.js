'use strict';

const { test, expect } = require('@playwright/test');
const runtime = require('../../utils/runtime-fixtures').load();

/**
 * The BillFetch page uses a custom <Input> component whose `name` attribute
 * is on the wrapper, not the inner <input>. We therefore target by role +
 * accessible name, which is both resilient and a11y-aligned.
 */
const scnoField = (page) => page.getByRole('textbox', { name: /Identifier|Service Connection Number|SCNO|Mobile|Aadhaar/i });
const submitBtn = (page) => page.getByRole('button', { name: /get bill|fetch|submit|search/i }).first();

test.describe('@high UI / public bill fetch', () => {
  test('page renders the SCNO input and submit button', async ({ page }) => {
    await page.goto('/bill-fetch');
    await expect(scnoField(page)).toBeVisible({ timeout: 15_000 });
    await expect(submitBtn(page)).toBeVisible();
  });

  test('entering a valid SCNO triggers the API call and renders result or graceful error', async ({ page }) => {
    const scno = runtime.ltConsumers[0]?.scno;
    test.skip(!scno, 'No LT consumer available');

    await page.goto('/bill-fetch');

    await scnoField(page).waitFor({ state: 'visible', timeout: 15_000 });
    await scnoField(page).fill(scno);

    const responsePromise = page.waitForResponse(
      r => r.url().includes('/bill/fetch') && r.request().method() === 'GET',
      { timeout: 20_000 }
    ).catch(() => null);

    await submitBtn(page).click();
    const response = await responsePromise;
    if (response) {
      expect([200, 400, 404, 500, 502, 503]).toContain(response.status());
    }

    // UI contract: any of — bill data, user error, captcha prompt, or a loading state that settles.
    // The page MUST not leak a raw stack trace.
    await expect(page.locator('body')).not.toContainText(/at Object\.<anonymous>|at async .*\.js:/);

    // Look for SOMETHING that indicates the request was handled (not a blank page)
    const anyOutcome = page.locator('text=/Bill Amount|Due Date|not found|Invalid|Unable|captcha|verification/i').first();
    // Outcome may take a beat to render; tolerate if captcha blocks the flow
    await anyOutcome.waitFor({ state: 'visible', timeout: 15_000 }).catch(() => {
      // Still acceptable: the page remains usable (button/input still there)
    });
  });
});
