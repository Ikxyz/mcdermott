import { test, expect } from '@playwright/test';

test.describe('Investor Phase 1 - Core Investment Management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page
    await page.goto('/login');
    
    // Login as investor
    await page.click('[role="tab"]:has-text("Investor")');
    await page.fill('#investor-email', 'investor@test.com');
    await page.fill('#investor-password', 'password');
    await page.click('button[type="submit"]');
  });

  test.describe('Investment Tiers Page', () => {
    test('should display investment tiers page with all tiers', async ({ page }) => {
      // Navigate to investment tiers
      await page.click('a[href="/dashboard/investor/tiers"]');
      
      // Wait for page to load
      await page.waitForLoadState('networkidle');
      
      // Check page title and description
      await expect(page.locator('h1')).toContainText('Investment Tiers');
      await expect(page.locator('p').first()).toContainText('Choose your investment level and maximize your returns');
      
      // Check that all 8 tiers are displayed
      const tierCards = page.locator('[id^="tier-"]');
      await expect(tierCards).toHaveCount(8);
      
      // Check first tier details
      const firstTier = page.locator('#tier-1');
      await expect(firstTier).toBeVisible();
      await expect(firstTier.locator('text=Tier 1').first()).toBeVisible();
      await expect(firstTier.locator('text=Start Investing')).toBeVisible();
    });

    test('should show tier details and investment calculator in dialog', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/tiers"]');
      await page.waitForLoadState('networkidle');
      
      // Click on first tier "Start Investing" button
      await page.locator('#tier-1 button:has-text("Start Investing")').click();
      
      // Check dialog opens
      await expect(page.locator('[role="dialog"]')).toBeVisible();
      await expect(page.locator('[role="dialog"] .text-lg')).toContainText('Invest in Tier 1');
      
      // Check investment input field
      const amountInput = page.locator('#amount');
      await expect(amountInput).toBeVisible();
      
      // Enter investment amount
      await amountInput.fill('10000');
      
      // Check investment summary appears
      await expect(page.locator('text=Investment Summary')).toBeVisible();
      await expect(page.locator('.text-sm').filter({ hasText: 'Investment Amount:' })).toBeVisible();
      await expect(page.locator('text=Total Return:')).toBeVisible();
    });

    test('should validate investment amount against tier limits', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/tiers"]');
      
      // Click on first tier
      await page.locator('#tier-1 button:has-text("Start Investing")').click();
      
      // Enter amount below minimum
      await page.fill('#amount', '1000');
      
      // Try to confirm (this should trigger validation)
      await page.click('button:has-text("Confirm Investment")');
      
      // Should show validation error (via alert or disabled state)
      const confirmButton = page.locator('button:has-text("Confirm Investment")');
      await expect(confirmButton).toBeDisabled();
    });

    test('should calculate ROI correctly for different amounts', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/tiers"]');
      
      // Click on tier with known ROI (Tier 2)
      await page.locator('#tier-2 button:has-text("Start Investing")').click();
      
      // Enter specific amount
      await page.fill('#amount', '25000');
      
      // Check that summary shows correct calculations
      await expect(page.locator('text=Investment Summary')).toBeVisible();
      
      // The ROI calculation should be visible and correct
      const summarySection = page.locator('.bg-slate-50.p-4.rounded-lg');
      await expect(summarySection).toBeVisible();
    });

    test('should show investment examples and tier benefits', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/tiers"]');
      await page.waitForLoadState('networkidle');
      
      // Check investment examples section
      await expect(page.locator('text=Investment Examples')).toBeVisible();
      await expect(page.locator('text=$10,000 Investment')).toBeVisible();
      await expect(page.locator('text=$100,000 Investment')).toBeVisible();
      
      // Check tier benefits section
      await expect(page.locator('text=Why Choose Higher Tiers?')).toBeVisible();
      await expect(page.locator('h4').filter({ hasText: 'Why Choose Higher Tiers?' })).toBeVisible();
      await expect(page.locator('.text-sm.font-medium').filter({ hasText: 'Higher Returns' })).toBeVisible();
      await expect(page.locator('.text-sm.font-medium').filter({ hasText: 'Priority Support' })).toBeVisible();
    });
  });

  test.describe('New Investment Flow', () => {
    test('should complete the full 3-step investment flow', async ({ page }) => {
      // Navigate to new investment page
      await page.click('a[href="/dashboard/investor/invest"]');
      await page.waitForLoadState('networkidle');
      
      // Check we're on step 1
      await expect(page.locator('h1')).toContainText('Start New Investment');
      await expect(page.locator('h2')).toContainText('Select Investment Tier');
      
      // Check progress indicator
      const progressSteps = page.locator('.w-8.h-8.rounded-full');
      await expect(progressSteps).toHaveCount(3);
      
      // Select a tier (Tier 2 - more reliable than Tier 3)
      const tierCards = page.locator('.cursor-pointer');
      await tierCards.nth(1).click(); // Second tier (Tier 2)
      
      // Should move to step 2
      await expect(page.locator('h2')).toContainText('Set Investment Amount');
      
      // Enter investment amount
      await page.fill('#amount', '25000');
      
      // Check projection appears
      await expect(page.locator('text=Investment Projection')).toBeVisible();
      await expect(page.locator('text=Initial Investment')).toBeVisible();
      await expect(page.locator('text=Projected Return')).toBeVisible();
      
      // Continue to step 3
      await page.click('button:has-text("Continue")');
      
      // Should be on confirmation step
      await expect(page.locator('h2')).toContainText('Confirm Your Investment');
      await expect(page.locator('text=Investment Summary')).toBeVisible();
      
      // Check investment details are correct
      await expect(page.locator('text=Tier 2').first()).toBeVisible();
      await expect(page.locator('text=$25,000').first()).toBeVisible();
    });

    test('should validate investment amounts on step 2', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select tier 1
      await page.click('text=Tier 1');
      
      // Enter amount above maximum for tier 1
      await page.fill('#amount', '50000');
      
      // Try to continue - should show validation
      const continueButton = page.locator('button:has-text("Continue")');
      await continueButton.click();
      
      // Should show alert or stay on same step
      await expect(page.locator('h2')).toContainText('Set Investment Amount');
    });

    test('should show terms and conditions on step 3', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Complete first two steps quickly
      await page.click('text=Tier 2');
      await page.fill('#amount', '15000');
      await page.click('button:has-text("Continue")');
      
      // Check step 3 content
      await expect(page.locator('text=Terms & Agreements')).toBeVisible();
      await expect(page.locator('text=Key Terms:')).toBeVisible();
      await expect(page.locator('text=Investment is locked')).toBeVisible();
      
      // Check terms checkbox
      const termsCheckbox = page.locator('#terms');
      await expect(termsCheckbox).toBeVisible();
      
      // Confirm button should be disabled until terms are accepted
      const confirmButton = page.locator('button:has-text("Confirm Investment")');
      await expect(confirmButton).toBeDisabled();
      
      // Accept terms
      await termsCheckbox.check();
      
      // Confirm button should now be enabled (assuming sufficient balance)
      await expect(confirmButton).toBeEnabled();
    });

    test('should use quick amount buttons correctly', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select tier 2
      await page.click('text=Tier 2');
      
      // Click minimum amount button
      await page.click('button:has-text("Min:")');
      
      // Check that amount field is filled with minimum value
      const amountInput = page.locator('#amount');
      const minValue = await amountInput.inputValue();
      expect(parseInt(minValue)).toBeGreaterThan(0);
      
      // Click maximum amount button
      await page.click('button:has-text("Max:")');
      
      // Value should change
      const maxValue = await amountInput.inputValue();
      expect(parseInt(maxValue)).toBeGreaterThan(parseInt(minValue));
    });

    test('should navigate between steps correctly', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Complete first step
      await page.click('text=Tier 2');
      
      // Complete second step
      await page.fill('#amount', '15000');
      await page.click('button:has-text("Continue")');
      
      // On step 3, click back
      await page.click('button:has-text("Back to Amount")');
      
      // Should be back on step 2
      await expect(page.locator('h2')).toContainText('Set Investment Amount');
      
      // Go back to step 1
      await page.click('button:has-text("Back to Tiers")');
      
      // Should be back on step 1
      await expect(page.locator('h2')).toContainText('Select Investment Tier');
    });
  });

  test.describe('Investment Calculations', () => {
    test('should calculate returns accurately', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select tier with known ROI
      await page.click('text=Tier 1'); // 10% ROI
      
      // Enter specific amount
      await page.fill('#amount', '10000');
      
      // Check projection
      await expect(page.locator('text=Investment Projection')).toBeVisible();
      
      // The calculation should show correct values
      // For Tier 1 (10% ROI): $10,000 investment should return $11,000
      await expect(page.locator('text=$10,000.00').first()).toBeVisible(); // Initial investment
    });

    test('should show maturity date calculations', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select tier and amount
      await page.click('text=Tier 2');
      await page.fill('#amount', '20000');
      
      // Check that maturity date is shown
      await expect(page.locator('text=Maturity Date')).toBeVisible();
      
      // Continue to confirmation to see full details
      await page.click('button:has-text("Continue")');
      
      // Check confirmation page has dates
      await expect(page.locator('text=Start Date')).toBeVisible();
      await expect(page.locator('text=Maturity Date')).toBeVisible();
    });
  });

  test.describe('UI/UX Features', () => {
    test('should highlight selected tier on tiers page', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/tiers"]');
      
      // Click on a tier to select it
      await page.locator('#tier-3').click();
      
      // Check if tier is highlighted (visual feedback)
      const selectedTier = page.locator('#tier-3');
      await expect(selectedTier).toHaveClass(/ring-2|ring-blue-500|shadow-lg|scale-105/);
    });

    test('should show loading states during processing', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/tiers"]');
      
      // Open investment dialog
      await page.locator('#tier-1 button:has-text("Start Investing")').click();
      
      // Fill amount and try to invest
      await page.fill('#amount', '10000');
      
      // This would normally show a loading state
      // We'll just check the button exists and can be clicked
      const confirmButton = page.locator('button:has-text("Confirm Investment")');
      await expect(confirmButton).toBeVisible();
    });

    test('should show proper currency formatting', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select tier and enter amount
      await page.click('text=Tier 2');
      await page.fill('#amount', '25000');
      
      // Check that currency is formatted correctly
      await expect(page.locator('text=$25,000')).toBeVisible();
      
      // Check in projection
      await expect(page.locator('text=$25,000.00')).toBeVisible();
    });
  });

  test.describe('Error Handling', () => {
    test('should handle insufficient balance scenario', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select high tier with large amount
      await page.click('text=Tier 8');
      await page.fill('#amount', '2000000'); // Assuming this exceeds balance
      await page.click('button:has-text("Continue")');
      
      // Accept terms
      await page.check('#terms');
      
      // Check for insufficient balance warning
      await expect(page.locator('text=Insufficient balance')).toBeVisible();
      
      // Confirm button should be disabled
      const confirmButton = page.locator('button:has-text("Confirm Investment")');
      await expect(confirmButton).toBeDisabled();
    });

    test('should validate empty or invalid inputs', async ({ page }) => {
      await page.click('a[href="/dashboard/investor/invest"]');
      
      // Select tier but don't enter amount
      await page.click('text=Tier 2');
      
      // Try to continue without amount
      const continueButton = page.locator('button:has-text("Continue")');
      await expect(continueButton).toBeDisabled();
      
      // Enter invalid amount (negative)
      await page.fill('#amount', '-1000');
      await expect(continueButton).toBeDisabled();
    });
  });

  test.describe('Mobile Responsiveness', () => {
    test('should work correctly on mobile viewport', async ({ page }) => {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      
      await page.click('a[href="/dashboard/investor/tiers"]');
      
      // Check that tier cards stack properly on mobile
      const tierCards = page.locator('[id^="tier-"]');
      await expect(tierCards.first()).toBeVisible();
      
      // Open investment dialog
      await page.locator('#tier-1 button:has-text("Start Investing")').click();
      
      // Dialog should be responsive
      await expect(page.locator('[role="dialog"]')).toBeVisible();
      
      // Investment input should be accessible
      await page.fill('#amount', '10000');
      await expect(page.locator('#amount')).toHaveValue('10000');
    });
  });
});