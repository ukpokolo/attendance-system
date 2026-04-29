# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\login.spec.ts >> Login >> redirects student to dashboard
- Location: playwright\e2e\login.spec.ts:5:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "http://localhost:3000/student/dashboard"
Received: "http://localhost:3000/login"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    9 × unexpected value "http://localhost:3000/login"

```

# Page snapshot

```yaml
- generic [ref=e1]:
    - main [ref=e2]:
        - generic [ref=e3]:
            - generic [ref=e4]:
                - generic [ref=e6]: school
                - generic [ref=e7]: ACADEMY
            - generic [ref=e8]:
                - heading "Track attendance. Stay accountable." [level=1] [ref=e9]:
                    - text: Track attendance.
                    - text: Stay accountable.
                - generic [ref=e10]:
                    - generic [ref=e11]:
                        - generic [ref=e13]: check_circle
                        - paragraph [ref=e14]: Check in with one tap
                    - generic [ref=e15]:
                        - generic [ref=e17]: bar_chart
                        - paragraph [ref=e18]: See your monthly progress
                    - generic [ref=e19]:
                        - generic [ref=e21]: shield
                        - paragraph [ref=e22]: Role-based access control
            - paragraph [ref=e24]: Frontend Engineering · Cohort 3 · 2026
        - generic [ref=e26]:
            - generic [ref=e27]:
                - generic [ref=e28]:
                    - generic [ref=e30]: school
                    - heading "Welcome back" [level=2] [ref=e31]
                    - paragraph [ref=e32]: Sign in to your academy account
                - generic [ref=e33]:
                    - generic [ref=e34]:
                        - generic [ref=e35]: Email address
                        - textbox "name@academy.com" [active] [ref=e36]
                    - generic [ref=e37]:
                        - generic [ref=e38]: Password
                        - generic [ref=e39]:
                            - textbox "••••••••" [ref=e40]: Student123!
                            - button "visibility" [ref=e41]:
                                - generic [ref=e42]: visibility
                    - button "Sign In" [ref=e43]
                - paragraph [ref=e45]: Forgot password? Contact your instructor
            - generic [ref=e46]:
                - generic [ref=e47]: Student
                - generic [ref=e48]: Admin
    - button "Open Next.js Dev Tools" [ref=e54] [cursor=pointer]:
        - img [ref=e55]
    - alert [ref=e60]
```

# Test source

```ts
  1  | // playwright/e2e/login.spec.ts
  2  | import { test, expect } from '@playwright/test';
  3  | test.describe('Login', () => {
  4  |   test.beforeEach(async ({ page }) => { await page.goto('/login'); });
  5  |   test('redirects student to dashboard', async ({ page }) => {
  6  |     await page.getByTestId('email-input').fill('ada@academy.com');
  7  |     await page.getByTestId('password-input').fill('Student123!');
  8  |     await page.getByTestId('login-btn').click();
  9  |     await page.waitForTimeout(20000);
> 10 |     await expect(page).toHaveURL(/student\/dashboard/);
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  11 |   });
  12 |   test('redirects admin to dashboard', async ({ page }) => {
  13 |     await page.getByTestId('email-input').fill('admin@academy.com');
  14 |     await page.getByTestId('password-input').fill('Admin1234!');
  15 |     await page.getByTestId('login-btn').click();
  16 |     await expect(page).toHaveURL(/admin\/dashboard/);
  17 |   });
  18 | })
```
