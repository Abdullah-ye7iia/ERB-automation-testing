import { test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://kothban-test.mostanad.ly/login');

  // Click on username input
  await page.getByRole('textbox', { name: 'اسم المستخدم' }).click();

  // Type username
  await page.getByRole('textbox', { name: 'اسم المستخدم' }).fill('خالد');

  // Click to show quick login options
  await page.getByRole('textbox', { name: 'اسم المستخدم' }).press('Alt+ControlOrMeta+Shift+ArrowUp');

  // Wait for quick login heading
  await page.getByRole('heading', { name: 'تسجيل دخول سريع' }).waitFor();

  // Select user
  await page.getByRole('button', { name: 'خا خالد الهاشمي @خالد' }).click();

  // Wait for login heading
  await page.getByRole('heading', { name: 'تسجيل الدخول' }).waitFor();

  // Click home branch button
  await page.getByRole('button', { name: 'home فرع طرابلس chevron_left' }).click();

  // Wait for navigation to complete
  await page.waitForLoadState('networkidle');

  // Save authentication state
  await page.context().storageState({ path: authFile });
});
