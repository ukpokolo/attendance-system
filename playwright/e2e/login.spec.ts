import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('redirects student to dashboard', async ({ page }) => {
    await page.getByTestId('email-input').pressSequentially('ada@academy.com');
    await page.getByTestId('password-input').pressSequentially('Student123!');
    await page.getByTestId('login-btn').click();
    await expect(page).toHaveURL(/student\/dashboard/, { timeout: 10000 });
  });

  test('redirects admin to dashboard', async ({ page }) => {
    await page.getByTestId('email-input').pressSequentially('admin@academy.com');
    await page.getByTestId('password-input').pressSequentially('Admin1234!');
    await page.getByTestId('login-btn').click();
    await expect(page).toHaveURL(/admin\/dashboard/, { timeout: 10000 });
  });
});
