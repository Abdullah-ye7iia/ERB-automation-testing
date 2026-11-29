import { test as setup } from '@playwright/test';

setup('authenticate for cont-all.mostanad.ly', async ({ page }) => {
  await page.goto('https://cont-all.mostanad.ly/login');
  
  // Fill in login credentials
  await page.getByRole('textbox', { name: /username|user|اسم المستخدم/i }).fill('hussein');
  await page.getByRole('textbox', { name: /password|pass|كلمة المرور/i }).fill('hussein');
  
  // Click login button
  await page.getByRole('button', { name: /login|دخول|تسجيل الدخول/i }).click();
  
  // Wait for successful login
  await page.waitForLoadState('networkidle');
  
  // Save authentication state
  await page.context().storageState({ path: 'playwright/.auth/cont-all-user.json' });
});
