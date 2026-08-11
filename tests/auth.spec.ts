import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  
  test('should display the login page correctly', async ({ page }) => {
    await page.goto('/login');
    
    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/OfficeTracker/);
    
    // Check if the main heading is visible
    await expect(page.getByRole('heading', { name: /Welcome back/i })).toBeVisible();
    
    // Check for email and password inputs
    await expect(page.getByPlaceholder(/Email/i)).toBeVisible();
    await expect(page.getByPlaceholder(/Password/i)).toBeVisible();
    
    // Check for login button
    await expect(page.getByRole('button', { name: /Log in/i })).toBeVisible();
  });

  test('should show validation errors on empty submission', async ({ page }) => {
    await page.goto('/login');
    
    // Click the login button without entering credentials
    await page.getByRole('button', { name: /Log in/i }).click();
    
    // Check for standard HTML5 validation messages (since inputs are required)
    const emailInput = page.getByPlaceholder(/Email/i);
    const isValid = await emailInput.evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(isValid).toBe(false);
  });
  
});
