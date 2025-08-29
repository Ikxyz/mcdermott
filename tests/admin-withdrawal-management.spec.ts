import { test, expect } from '@playwright/test';

test.describe('Admin Withdrawal Management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page
    await page.goto('/login');
    
    // Login as admin (development mode should show role tabs)
    await page.click('[role="tab"]:has-text("Admin")');
    await page.fill('#admin-email', 'admin@test.com');
    await page.fill('#admin-password', 'password');
    await page.click('button[type="submit"]');
    
    // Navigate to withdrawal management page
    await page.click('a[href="/dashboard/admin/withdrawals"]');
  });

  test('should display withdrawal management page', async ({ page }) => {
    // Wait for the page to load
    await expect(page.locator('h1')).toContainText('Withdrawal Management');
    
    // Check if table is present
    await expect(page.locator('table')).toBeVisible();
    
    // Check if all 3 withdrawal requests are present
    await expect(page.locator('table tbody tr')).toHaveCount(3);
    
    // Check if first withdrawal contains expected data
    await expect(page.locator('table tbody tr:first-child')).toContainText('John Smith');
    await expect(page.locator('table tbody tr:first-child')).toContainText('$42,000.00');
    await expect(page.locator('table tbody tr:first-child')).toContainText('Completed');
  });

  test('should filter withdrawals by search term', async ({ page }) => {
    // Type in search box - search for John Smith's withdrawals
    await page.fill('input[placeholder="Search withdrawals..."]', 'John Smith');
    
    // Should show all 3 withdrawals (all belong to John Smith in mock data)
    await expect(page.locator('table tbody tr')).toHaveCount(3);
  });

  test('should filter withdrawals by status', async ({ page }) => {
    // Click on status filter
    await page.click('[role="combobox"]');
    await page.click('[role="option"]:has-text("Pending")');
    
    // Should show only pending withdrawals (1 out of 3)
    const rows = page.locator('table tbody tr');
    await expect(rows).toHaveCount(1);
    
    // Verify the visible row has "Pending" badge in the status column (5th column)
    const statusCell = rows.first().locator('td').nth(4);
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText('Pending');
  });

  test('should display correct stats', async ({ page }) => {
    // Check stats cards
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    
    // Should show 3 total withdrawal requests
    await expect(statsCards.first()).toContainText('3');
    
    // Should show 1 pending review
    await expect(statsCards.nth(1)).toContainText('1');
    
    // Should show 1 processing
    await expect(statsCards.nth(2)).toContainText('1');
    
    // Should show pending amount ($5,000 from the pending withdrawal)
    await expect(statsCards.nth(3)).toContainText('$20,000.00');
  });

  test('should approve pending withdrawal and generate token', async ({ page }) => {
    // Find the pending withdrawal and click approve button
    const pendingRow = page.locator('table tbody tr', { hasText: 'Pending' });
    const statusCell = pendingRow.locator('td').nth(4);
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText('Pending');
    
    // Click the approve button (green checkmark)
    await pendingRow.locator('button:has(svg)').first().click();
    
    // Verify the status changed to Processing
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText('Processing');
    
    // Verify a token was generated (should start with MCT-)
    const tokenCell = pendingRow.locator('td').nth(5); // Token column
    await expect(tokenCell).toContainText('MCT-');
    
    // Verify stats are updated - processing count should now be 2
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    await expect(statsCards.nth(2)).toContainText('2');
  });

  test('should reject pending withdrawal', async ({ page }) => {
    // Find the pending withdrawal and click reject button
    const pendingRow = page.locator('table tbody tr', { hasText: 'Pending' });
    const statusCell = pendingRow.locator('td').nth(4);
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText('Pending');
    
    // Click the reject button (red X)
    await pendingRow.locator('button:has(svg)').nth(1).click();
    
    // Verify the status changed to Rejected
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText("Can't Withdraw");
    
    // Verify stats are updated - pending count should now be 0
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    await expect(statsCards.nth(1)).toContainText('0');
  });

  test('should complete processing withdrawal', async ({ page }) => {
    // Find the processing withdrawal and click complete button
    const processingRow = page.locator('table tbody tr', { hasText: 'Processing' });
    const statusCell = processingRow.locator('td').nth(4);
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText('Processing');
    
    // Click the complete button (clock icon)
    await processingRow.locator('button:has(svg)').first().click();
    
    // Verify the status changed to Completed
    await expect(statusCell.locator('[data-slot="badge"]')).toContainText('Completed');
    
    // Verify stats are updated - processing count should now be 0
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    await expect(statsCards.nth(2)).toContainText('0');
  });

  test('should show correct payment method badges', async ({ page }) => {
    // Check that payment methods are displayed correctly by finding payment method badges
    const bankBadge = page.locator('[data-slot="badge"]', { hasText: 'bank' });
    await expect(bankBadge.first()).toBeVisible();
    
    const cryptoBadge = page.locator('[data-slot="badge"]', { hasText: 'crypto' });
    await expect(cryptoBadge).toBeVisible();
  });

  test('should clear search when search term is deleted', async ({ page }) => {
    // Search for something
    await page.fill('input[placeholder="Search withdrawals..."]', 'crypto');
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    
    // Clear search
    await page.fill('input[placeholder="Search withdrawals..."]', '');
    
    // Should show all withdrawals again
    await expect(page.locator('table tbody tr')).toHaveCount(3);
  });

  test('should show empty state when no results match search', async ({ page }) => {
    // Search for non-existent withdrawal
    await page.fill('input[placeholder="Search withdrawals..."]', 'NonExistent');
    
    // Should show empty state message
    await expect(page.locator('table tbody tr td')).toContainText('No withdrawal requests found matching your search criteria.');
  });

  test('should update stats when filtering', async ({ page }) => {
    // Apply status filter for completed withdrawals
    await page.click('[role="combobox"]');
    await page.click('[role="option"]:has-text("Completed")');
    
    // Check that filtered count is updated
    const statsCards = page.locator('.grid .text-2xl.font-bold');
    await expect(statsCards.first()).toContainText('1'); // 1 completed withdrawal
    
    // Check "of X total" text appears
    await expect(page.locator('.text-xs.text-muted-foreground')).toContainText('of 3 total');
  });

  test('should display formatted currency values correctly', async ({ page }) => {
    // Check that currency values are properly formatted
    const highAmountRow = page.locator('table tbody tr', { hasText: '$42,000.00' });
    await expect(highAmountRow).toBeVisible();
    
    const mediumAmountRow = page.locator('table tbody tr', { hasText: '$15,000.00' });
    await expect(mediumAmountRow).toBeVisible();
    
    const smallAmountRow = page.locator('table tbody tr', { hasText: '$5,000.00' });
    await expect(smallAmountRow).toBeVisible();
  });

  test('should show different action buttons based on withdrawal status', async ({ page }) => {
    // Pending withdrawal should show approve/reject buttons
    const pendingRow = page.locator('table tbody tr', { hasText: 'Pending' });
    await expect(pendingRow.locator('button[class*="text-green-600"]')).toBeVisible(); // Approve button
    await expect(pendingRow.locator('button[class*="text-red-600"]')).toBeVisible();   // Reject button
    
    // Processing withdrawal should show complete button
    const processingRow = page.locator('table tbody tr', { hasText: 'Processing' });
    await expect(processingRow.locator('button[class*="text-blue-600"]')).toBeVisible(); // Complete button
    
    // Completed withdrawal should show "Complete" text
    const completedRow = page.locator('table tbody tr', { hasText: 'Completed' });
    await expect(completedRow).toContainText('Complete');
  });

  test('should display token for processing and completed withdrawals', async ({ page }) => {
    // Completed withdrawal should have a token (from mock data)
    const completedRow = page.locator('table tbody tr', { hasText: 'Completed' });
    const completedTokenCell = completedRow.locator('td').nth(5);
    await expect(completedTokenCell).toContainText('MCT-');
    
    // Processing withdrawal initially doesn't have token in mock data
    const processingRow = page.locator('table tbody tr', { hasText: 'Processing' });
    const processingTokenCell = processingRow.locator('td').nth(5);
    await expect(processingTokenCell).toContainText('-');
    
    // Pending withdrawal should show "-" for token
    const pendingRow = page.locator('table tbody tr', { hasText: 'Pending' });
    const pendingTokenCell = pendingRow.locator('td').nth(5);
    await expect(pendingTokenCell).toContainText('-');
  });
});