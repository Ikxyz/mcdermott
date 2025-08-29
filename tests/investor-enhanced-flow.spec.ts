import { test, expect } from '@playwright/test';

test.describe('Investor Enhanced Flow - Payment & Receipt', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.click('[role="tab"]:has-text("Investor")');
    await page.fill('#investor-email', 'investor@test.com');
    await page.fill('#investor-password', 'password');
    await page.click('button[type="submit"]');
  });

  test('should complete investment with account balance payment', async ({ page }) => {
    // Navigate to investment flow
    await page.click('a[href="/dashboard/investor/invest"]');
    await page.waitForLoadState('networkidle');
    
    // Step 1: Select tier
    const tierCards = page.locator('.cursor-pointer');
    await tierCards.first().click();
    
    // Step 2: Enter amount
    await page.fill('#amount', '10000');
    await page.click('button:has-text("Continue")');
    
    // Step 3: Select payment method and confirm
    await page.click('.cursor-pointer:has-text("Account Balance")');
    await page.check('#terms');
    await page.click('button:has-text("Confirm Investment")');
    
    // Should show receipt
    await expect(page.locator('text=Investment Confirmed!')).toBeVisible();
    await expect(page.locator('text=Investment Receipt')).toBeVisible();
    await expect(page.locator('text=Transaction ID:')).toBeVisible();
  });

  test('should show bank transfer instructions when selected', async ({ page }) => {
    await page.click('a[href="/dashboard/investor/invest"]');
    await page.waitForLoadState('networkidle');
    
    // Complete first two steps
    const tierCards = page.locator('.cursor-pointer');
    await tierCards.nth(1).click();
    await page.fill('#amount', '25000');
    await page.click('button:has-text("Continue")');
    
    // Select bank transfer
    await page.click('.cursor-pointer:has-text("Bank Transfer")');
    
    // Should show bank transfer instructions
    await expect(page.locator('text=Bank Transfer Instructions')).toBeVisible();
    await expect(page.locator('text=Account Name:')).toBeVisible();
    await expect(page.locator('text=Account Number:')).toBeVisible();
    await expect(page.locator('text=Routing Number:')).toBeVisible();
  });

  test('should require payment method selection', async ({ page }) => {
    await page.click('a[href="/dashboard/investor/invest"]');
    await page.waitForLoadState('networkidle');
    
    // Complete first two steps
    const tierCards = page.locator('.cursor-pointer');
    await tierCards.first().click();
    await page.fill('#amount', '10000');
    await page.click('button:has-text("Continue")');
    
    // Accept terms but don't select payment method
    await page.check('#terms');
    
    // Confirm button should be disabled
    const confirmButton = page.locator('button:has-text("Confirm Investment")');
    await expect(confirmButton).toBeDisabled();
    
    // Select payment method - button should become enabled
    await page.click('.cursor-pointer:has-text("Account Balance")');
    await expect(confirmButton).toBeEnabled();
  });

  test('should show receipt with correct payment method', async ({ page }) => {
    await page.click('a[href="/dashboard/investor/invest"]');
    await page.waitForLoadState('networkidle');
    
    // Complete flow with bank transfer
    const tierCards = page.locator('.cursor-pointer');
    await tierCards.nth(1).click();
    await page.fill('#amount', '20000');
    await page.click('button:has-text("Continue")');
    
    await page.click('.cursor-pointer:has-text("Bank Transfer")');
    await page.check('#terms');
    await page.click('button:has-text("Confirm Investment")');
    
    // Receipt should show bank transfer and pending status
    await expect(page.locator('text=Investment Confirmed!')).toBeVisible();
    await expect(page.locator('text=Bank Transfer')).toBeVisible();
    await expect(page.locator('text=Pending Payment')).toBeVisible();
  });
});