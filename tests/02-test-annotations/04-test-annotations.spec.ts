// Test description:
// Action: Demonstrate Playwright test annotations and skip rules
// Input: Annotated test cases and browser conditions
// Expected: Only applicable tests run and skipped or failing cases behave as configured
import { test, expect} from '@playwright/test';

test("Verify", async({page})=>{});


test.skip('checkout with PayPal', async ({ page }) => {
  // never executes
});

// Use test.only(...) temporarily to focus a test; remove .only before committing.
test('login as testing', async ({ page }) => {
  // This runs with the rest of the suite, including on CI.
});

test.fail('cart total is wrong, BUG-451', async () => {
  expect(90).toBe(100);   // actually returns 90
});

test.fixme('upload 2GB file', async () => {
  // skipped, but flagged as "needs fixing"
});

test('full regression report', async () => {
  test.slow();
  console.log(test.info().timeout);   // 90000 instead of 30000
});

test('mobile layout', async ({ page, browserName }) => {
  test.fixme(browserName === 'webkit', 'Safari renders menu wrong');

  await page.goto("https://sdet.live");



});