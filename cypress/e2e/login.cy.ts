// playwright/e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('redirects student to dashboard', async ({ page }) => {
    await page.getByTestId('email-input').fill('ada@academy.com');
    await page.getByTestId('password-input').fill('Student123!');

    // Wait for the API call AND navigation together
    await Promise.all([
      page.waitForResponse((res) => res.url().includes('/users') && res.status() === 200),
      page.getByTestId('login-btn').click(),
    ]);

    await expect(page).toHaveURL(/student\/dashboard/, { timeout: 10000 });
  });

  test('redirects admin to dashboard', async ({ page }) => {
    await page.getByTestId('email-input').fill('admin@academy.com');
    await page.getByTestId('password-input').fill('Admin1234!');

    await Promise.all([
      page.waitForResponse((res) => res.url().includes('/users') && res.status() === 200),
      page.getByTestId('login-btn').click(),
    ]);

    await expect(page).toHaveURL(/admin\/dashboard/, { timeout: 10000 });
  });
});
