import { test, expect } from '@playwright/test';

test.describe('Admin Investor Management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page
    await page.goto('/login');
    
    // Login as admin (development mode should show role tabs)
    await page.click('[data-value="admin"]');
    await page.fill('#admin-email', 'admin@test.com');
    await page.fill('#admin-password', 'password');
    await page.click('button[type="submit"]');
    
    // Navigate to investors page
    await page.click('a[href="/dashboard/admin/investors"]');
  });

  test('should display investor list', async ({ page }) => {
    // Wait for the page to load
    await expect(page.locator('h1')).toContainText('Investor Management');
    
    // Check if table is present
    await expect(page.locator('table')).toBeVisible();
    
    // Check if at least one investor row is present
    await expect(page.locator('table tbody tr')).toHaveCount(5); // We have 5 mock investors
  });

  test('should filter investors by search term', async ({ page }) => {
    // Type in search box
    await page.fill('input[placeholder="Search investors..."]', 'John');
    
    // Should show only John Smith
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    await expect(page.locator('table tbody tr')).toContainText('John Smith');
  });

  test('should filter investors by status', async ({ page }) => {
    // Click on status filter
    await page.click('[role="combobox"]');
    await page.click('[role="option"]:has-text("Active")');
    
    // Should show only active investors
    const rows = page.locator('table tbody tr');
    const count = await rows.count();
    
    // Verify all visible rows have "active" badge
    for (let i = 0; i < count; i++) {
      await expect(rows.nth(i).locator('[role="status"]')).toContainText('active');
    }
  });

  test('should open investor detail modal when clicking view button', async ({ page }) => {
    // Click the first view button (eye icon)
    await page.click('table tbody tr:first-child button:has(svg)');
    
    // Check if modal is open
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    await expect(page.locator('[role="dialog"] h2')).toContainText('John Smith');
    
    // Check if modal has investor details
    await expect(page.locator('[role="dialog"]')).toContainText('john.smith@email.com');
    await expect(page.locator('[role="dialog"]')).toContainText('Investment Summary');
  });

  test('should close modal when clicking close button', async ({ page }) => {
    // Open modal
    await page.click('table tbody tr:first-child button:has(svg)');
    await expect(page.locator('[role="dialog"]')).toBeVisible();
    
    // Click close button
    await page.click('[role="dialog"] button:has-text("Close")');
    
    // Modal should be closed
    await expect(page.locator('[role="dialog"]')).not.toBeVisible();
  });

  test('should display correct stats', async ({ page }) => {
    // Check stats cards
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    
    // Should show 5 total investors
    await expect(statsCards.first()).toContainText('5');
    
    // Should show correct number of active investors (4 out of 5)
    await expect(statsCards.nth(1)).toContainText('4');
  });

  test('should clear search when search term is deleted', async ({ page }) => {
    // Search for something
    await page.fill('input[placeholder="Search investors..."]', 'John');
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    
    // Clear search
    await page.fill('input[placeholder="Search investors..."]', '');
    
    // Should show all investors again
    await expect(page.locator('table tbody tr')).toHaveCount(5);
  });

  test('should show empty state when no results match search', async ({ page }) => {
    // Search for non-existent investor
    await page.fill('input[placeholder="Search investors..."]', 'NonExistent');
    
    // Should show empty state message
    await expect(page.locator('table tbody tr td')).toContainText('No investors found matching your search criteria.');
  });
});