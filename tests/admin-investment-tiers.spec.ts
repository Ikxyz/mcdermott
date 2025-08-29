import { test, expect } from '@playwright/test';

test.describe('Admin Investment Tiers Management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page
    await page.goto('/login');
    
    // Login as admin (development mode should show role tabs)
    await page.click('[role="tab"]:has-text("Admin")');
    await page.fill('#admin-email', 'admin@test.com');
    await page.fill('#admin-password', 'password');
    await page.click('button[type="submit"]');
    
    // Navigate to investment tiers page
    await page.click('a[href="/dashboard/admin/investments/tiers"]');
  });

  test('should display investment tiers list', async ({ page }) => {
    // Wait for the page to load
    await expect(page.locator('h1')).toContainText('Investment Tiers Management');
    
    // Check if table is present
    await expect(page.locator('table')).toBeVisible();
    
    // Check if all 8 tiers are present
    await expect(page.locator('table tbody tr')).toHaveCount(8);
    
    // Check if first tier contains expected data
    await expect(page.locator('table tbody tr:first-child')).toContainText('Tier 1');
    await expect(page.locator('table tbody tr:first-child')).toContainText('$5K - $10K');
    await expect(page.locator('table tbody tr:first-child')).toContainText('10%');
  });

  test('should filter tiers by search term', async ({ page }) => {
    // Type in search box
    await page.fill('input[placeholder="Search tiers..."]', 'Tier 1');
    
    // Should show only Tier 1
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    await expect(page.locator('table tbody tr')).toContainText('Tier 1');
  });

  test('should filter tiers by status', async ({ page }) => {
    // Click on status filter
    await page.click('[role="combobox"]');
    await page.click('[role="option"]:has-text("Active")');
    
    // Should show only active tiers (6 out of 8)
    const rows = page.locator('table tbody tr');
    await expect(rows).toHaveCount(6);
    
    // Verify all visible rows have "Active" badge
    for (let i = 0; i < 6; i++) {
      await expect(rows.nth(i).locator('[data-slot="badge"]')).toContainText('Active');
    }
  });

  test('should display correct stats', async ({ page }) => {
    // Check stats cards
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    
    // Should show 8 total tiers
    await expect(statsCards.first()).toContainText('8');
    
    // Should show 6 active tiers
    await expect(statsCards.nth(1)).toContainText('6');
    
    // Should show maximum investment capacity for active tiers
    await expect(statsCards.nth(2)).toContainText('$');
    
    // Should show highest ROI (45% from active tiers)
    await expect(statsCards.nth(3)).toContainText('40');
  });

  test('should toggle tier status when clicking power button', async ({ page }) => {
    // Find an active tier (Tier 1) and click its power button
    const tier1Row = page.locator('table tbody tr', { hasText: 'Tier 1' });
    await expect(tier1Row.locator('[data-slot="badge"]')).toContainText('Active');
    
    // Click the power button to deactivate
    await tier1Row.locator('button:has(svg)').nth(1).click(); // Second button is the power button
    
    // Verify the status changed to Inactive
    await expect(tier1Row.locator('[data-slot="badge"]')).toContainText('Inactive');
    
    // Click again to reactivate
    await tier1Row.locator('button:has(svg)').nth(1).click();
    
    // Verify the status changed back to Active
    await expect(tier1Row.locator('[data-slot="badge"]')).toContainText('Active');
  });

  test('should show correct investment ranges and ROI rates', async ({ page }) => {
    // Check specific tier data
    const tier3Row = page.locator('table tbody tr', { hasText: 'Tier 3' });
    await expect(tier3Row).toContainText('$25K - $50K');
    await expect(tier3Row).toContainText('90 Days');
    await expect(tier3Row).toContainText('20%');
    
    const tier5Row = page.locator('table tbody tr', { hasText: 'Tier 5' });
    await expect(tier5Row).toContainText('$100K - $500K');
    await expect(tier5Row).toContainText('210 Days');
    await expect(tier5Row).toContainText('30%');
  });

  test('should clear search when search term is deleted', async ({ page }) => {
    // Search for something
    await page.fill('input[placeholder="Search tiers..."]', 'Tier 1');
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    
    // Clear search
    await page.fill('input[placeholder="Search tiers..."]', '');
    
    // Should show all tiers again
    await expect(page.locator('table tbody tr')).toHaveCount(8);
  });

  test('should show empty state when no results match search', async ({ page }) => {
    // Search for non-existent tier
    await page.fill('input[placeholder="Search tiers..."]', 'NonExistent');
    
    // Should show empty state message
    await expect(page.locator('table tbody tr td')).toContainText('No investment tiers found matching your search criteria.');
  });

  test('should display formatted currency values correctly', async ({ page }) => {
    // Check that currency values are properly formatted
    const tier8Row = page.locator('table tbody tr', { hasText: 'Tier 8' });
    await expect(tier8Row).toContainText('$5,000,000.00'); // Min investment
    await expect(tier8Row).toContainText('$10,000,000.00'); // Max investment
  });

  test('should update stats when filtering', async ({ page }) => {
    // Apply status filter for inactive tiers
    await page.click('[role="combobox"]');
    await page.click('[role="option"]:has-text("Inactive")');
    
    // Check that filtered count is updated
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    await expect(statsCards.first()).toContainText('2'); // 2 inactive tiers
    
    // Check "of X total" text appears
    await expect(page.locator('.text-xs.text-muted-foreground')).toContainText('of 8 total');
  });

  test('should open create new tier modal when clicking create button', async ({ page }) => {
    // Click the Create New Tier button
    await page.click('button:has-text("Create New Tier")');
    
    // Check if modal is open
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    await expect(page.locator('[role="dialog"] h2')).toContainText('Create New Investment Tier');
    
    // Check if form fields are present
    await expect(page.locator('#tierNumber')).toBeVisible();
    await expect(page.locator('#minInvestment')).toBeVisible();
    await expect(page.locator('#maxInvestment')).toBeVisible();
    await expect(page.locator('#roi')).toBeVisible();
    await expect(page.locator('#duration')).toBeVisible();
  });

  test('should close create tier modal when clicking cancel', async ({ page }) => {
    // Open modal
    await page.click('button:has-text("Create New Tier")');
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    
    // Click cancel button
    await page.click('button:has-text("Cancel")');
    
    // Modal should be closed
    await expect(page.locator('[role="dialog"]')).not.toBeVisible();
  });

  test('should create new tier with valid data', async ({ page }) => {
    // Count initial tiers (should be 8)
    await expect(page.locator('table tbody tr')).toHaveCount(8);
    
    // Open create modal
    await page.click('button:has-text("Create New Tier")');
    
    // Fill form with valid data
    await page.fill('#minInvestment', '200000');
    await page.fill('#maxInvestment', '500000');
    await page.fill('#roi', '25');
    await page.fill('#duration', '180');
    
    // Create the tier
    await page.click('button:has-text("Create Tier")');
    
    // Modal should close
    await expect(page.locator('[role="dialog"]')).not.toBeVisible();
    
    // Should have one more tier (9 total)
    await expect(page.locator('table tbody tr')).toHaveCount(9);
    
    // Should find the new tier in the table
    const tier9Row = page.locator('table tbody tr', { hasText: 'Tier 9' });
    await expect(tier9Row).toContainText('Tier 9');
    await expect(tier9Row).toContainText('25%');
    await expect(tier9Row).toContainText('180 Days');
  });
});