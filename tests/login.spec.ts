import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('تسجيل الدخول والتنقل إلى المخازن', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await expect(loginPage.showPasswordButton).toBeVisible();

  await loginPage.clickUsernameInput();
  await loginPage.usernameInput.press('Alt+ControlOrMeta+Shift+ArrowUp');
  await expect(loginPage.quickLoginHeading).toBeVisible();

  await loginPage.selectUser();
  await expect(loginPage.loginHeading).toBeVisible();

  await loginPage.clickHomeBranchButton();
  await expect(loginPage.navigationMenu).toBeVisible();

  await loginPage.clickHomeButton();
  await expect(loginPage.marketersAccountsButton).toBeVisible();

  await loginPage.clickWarehousesButton();
  await expect(loginPage.warehousesHeading).toBeVisible();

  await loginPage.clickDescriptionButton();
  await expect(loginPage.tableRow).toBeVisible();

  await loginPage.clickProductInput();
  await loginPage.fillProductInput('');
  await loginPage.clickProductInput();
  await loginPage.clickProductInput();
  await loginPage.doubleClickProductInput();

  await loginPage.clickEmptyButton();
  await expect(page.getByRole('option', { name: '.برنزيني بيلي بانكو لازيرا م' })).toBeVisible();

  await loginPage.selectProduct('.برنزيني بيلي بانكو لازيرا م');
  await expect(loginPage.filterButton).toBeVisible();

  await loginPage.clickSearchButton();
  await expect(loginPage.trendingUpRow).toBeVisible();

  await loginPage.clickFirstEmptyButton();
  await expect(page.getByRole('option', { name: '.برنزيني بيلي بانكو لازيرا م' })).toBeVisible();

  await loginPage.selectProduct('بومبة زيت النترا +سيراتو م16');
});
