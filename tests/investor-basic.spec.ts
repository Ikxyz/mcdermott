import { test, expect } from '@playwright/test';

test.describe('Investor Basic Flow Test', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.click('[role="tab"]:has-text("Investor")');
    await page.fill('#investor-email', 'investor@test.com');
    await page.fill('#investor-password', 'password');
    await page.click('button[type="submit"]');
  });

  test('should access investment tiers page', async ({ page }) => {
    await page.click('a[href="/dashboard/investor/tiers"]');
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator('h1')).toContainText('Investment Tiers');
    await expect(page.locator('[id^="tier-"]')).toHaveCount(8);
  });

  test('should access new investment page', async ({ page }) => {
    await page.click('a[href="/dashboard/investor/invest"]');
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator('h1')).toContainText('Start New Investment');
    await expect(page.locator('h2')).toContainText('Select Investment Tier');
  });

  test('should open tier investment dialog', async ({ page }) => {
    await page.click('a[href="/dashboard/investor/tiers"]');
    await page.waitForLoadState('networkidle');
    
    await page.locator('#tier-1 button:has-text("Start Investing")').click();
    await expect(page.locator('[role="dialog"]')).toBeVisible();
  });
});