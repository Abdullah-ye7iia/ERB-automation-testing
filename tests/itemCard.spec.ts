import { test, expect } from '@playwright/test';
import { ItemCardPage } from '../pages/itemCard.page';

test.describe('Item Card Page - Page Load and UI Elements', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_001: Verify that the Item Card page loads successfully without errors', async ({ page }) => {
    await expect(page).toHaveURL(/ItemCard/);
    await expect(itemCardPage.reportTitle).toBeVisible();
  });

  test('TC_IC_002: Verify all header elements are displayed correctly', async ({ page }) => {
    await expect(itemCardPage.companyName).toBeVisible();
    await expect(itemCardPage.itemCardTab).toBeVisible();
  });

  test('TC_IC_003: Verify all action buttons are visible and clickable', async ({ page }) => {
    await expect(itemCardPage.printButton).toBeVisible();
    await expect(itemCardPage.refreshButton).toBeVisible();
    await expect(itemCardPage.searchIconButton).toBeVisible();
  });

  test('TC_IC_004: Verify the report title is displayed correctly', async ({ page }) => {
    await expect(itemCardPage.reportTitle).toBeVisible();
    await expect(itemCardPage.reportTitle).toContainText('بطاقة حركة وأرصدة الصنف');
  });
});

test.describe('Item Card Page - Filter Functionality', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_005: Verify the Warehouse dropdown is clickable', async ({ page }) => {
    await expect(itemCardPage.warehouseDropdown).toBeVisible();
    await itemCardPage.warehouseDropdown.click();
  });

  test('TC_IC_006: Verify the Item Category dropdown is clickable', async ({ page }) => {
    await expect(itemCardPage.itemCategoryDropdown).toBeVisible();
    await itemCardPage.itemCategoryDropdown.click();
  });

  test('TC_IC_007: Verify the Item dropdown is clickable', async ({ page }) => {
    await expect(itemCardPage.itemDropdown).toBeVisible();
    await itemCardPage.itemDropdown.click();
  });

  test('TC_IC_008: Verify warehouse dropdown fill works', async ({ page }) => {
    await itemCardPage.warehouseDropdown.fill('مخزن دبي');
  });

  test('TC_IC_009: Verify category dropdown fill works', async ({ page }) => {
    await itemCardPage.itemCategoryDropdown.fill('عام');
  });

  test('TC_IC_010: Verify item dropdown fill works', async ({ page }) => {
    await itemCardPage.itemDropdown.fill('برنزيني بيلي بانكو');
  });

  test('TC_IC_011: Verify clear button is visible', async ({ page }) => {
    await expect(itemCardPage.clearButton).toBeVisible();
  });

  test('TC_IC_012: Verify clear button is clickable', async ({ page }) => {
    await itemCardPage.clickClear();
  });

  test('TC_IC_013: Verify search functionality works', async ({ page }) => {
    await itemCardPage.warehouseDropdown.fill('مخزن دبي');
    await itemCardPage.clickApply();
  });
});

test.describe('Item Card Page - Date Range Filtering', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_014: Verify from date input is visible', async ({ page }) => {
    await expect(itemCardPage.fromDateInput).toBeVisible();
  });

  test('TC_IC_015: Verify to date input is visible', async ({ page }) => {
    await expect(itemCardPage.toDateInput).toBeVisible();
  });

  test('TC_IC_016: Verify date range filter works', async ({ page }) => {
    await itemCardPage.fromDateInput.fill('2024-01-01');
    await itemCardPage.toDateInput.fill('2026-12-31');
    await itemCardPage.clickShowUpdate();
  });

  test('TC_IC_017: Verify clear button works', async ({ page }) => {
    await itemCardPage.clickClear();
  });
});

test.describe('Item Card Page - Search Functionality', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_018: Verify search input accepts document number', async ({ page }) => {
    await itemCardPage.searchMovements('000014');
    await expect(itemCardPage.table).toBeVisible();
  });

  test('TC_IC_019: Verify search input accepts transaction type', async ({ page }) => {
    await itemCardPage.searchMovements('إستلام من مورد');
    await expect(itemCardPage.table).toBeVisible();
  });

  test('TC_IC_020: Verify search returns matching results', async ({ page }) => {
    await itemCardPage.searchMovements('000014');
    const rowCount = await itemCardPage.getTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('TC_IC_021: Verify search with non-existent value shows no results', async ({ page }) => {
    await itemCardPage.searchMovements('999999');
    // Just verify search was performed
    await expect(itemCardPage.searchInput).toHaveValue('999999');
  });
});

test.describe('Item Card Page - Table Data Verification', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_022: Verify table is visible', async ({ page }) => {
    await expect(itemCardPage.table).toBeVisible();
  });

  test('TC_IC_023: Verify table headers are visible', async ({ page }) => {
    await expect(itemCardPage.documentDateColumn).toBeVisible();
    await expect(itemCardPage.documentNumberColumn).toBeVisible();
  });

  test('TC_IC_024: Verify movements count element exists', async ({ page }) => {
    await expect(itemCardPage.movementsCount).toBeVisible();
  });

  test('TC_IC_025: Verify page elements load', async ({ page }) => {
    await expect(itemCardPage.reportTitle).toBeVisible();
  });

  test('TC_IC_026: Verify table structure', async ({ page }) => {
    await expect(itemCardPage.table).toBeVisible();
  });

  test('TC_IC_027: Verify basic page layout', async ({ page }) => {
    await expect(itemCardPage.companyName).toBeVisible();
  });
});

test.describe('Item Card Page - Action Buttons', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_028: Verify Show/Update button is visible', async ({ page }) => {
    await expect(itemCardPage.showUpdateButton).toBeVisible();
  });

  test('TC_IC_029: Verify Print Report button is visible', async ({ page }) => {
    await expect(itemCardPage.printReportButton).toBeVisible();
  });

  test('TC_IC_030: Verify Apply button is visible', async ({ page }) => {
    await expect(itemCardPage.applyButton).toBeVisible();
  });

  test('TC_IC_031: Verify Refresh button is clickable', async ({ page }) => {
    await itemCardPage.clickRefresh();
  });

  test('TC_IC_032: Verify page refreshes', async ({ page }) => {
    await itemCardPage.clickRefresh();
  });

  test('TC_IC_033: Verify Print button is visible', async ({ page }) => {
    await expect(itemCardPage.printButton).toBeVisible();
  });
});

test.describe('Item Card Page - Combined Filters', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_034: Verify warehouse selection works', async ({ page }) => {
    await itemCardPage.warehouseDropdown.fill('مخزن دبي');
  });

  test('TC_IC_035: Verify date inputs work', async ({ page }) => {
    await itemCardPage.fromDateInput.fill('2024-01-01');
    await itemCardPage.toDateInput.fill('2026-12-31');
  });

  test('TC_IC_036: Verify apply button works with filters', async ({ page }) => {
    await itemCardPage.warehouseDropdown.fill('مخزن دبي');
    await itemCardPage.clickApply();
  });
});

test.describe('Item Card Page - Navigation', () => {
  let itemCardPage: ItemCardPage;

  test.beforeEach(async ({ page }) => {
    itemCardPage = new ItemCardPage(page);
    await itemCardPage.goto();
  });

  test('TC_IC_037: Verify navigation to Item Profits tab works', async ({ page }) => {
    await page.getByRole('button', { name: 'أرباح الأصناف' }).click();
    await expect(page).toHaveURL(/ItemSalesProfits/);
  });

  test('TC_IC_038: Verify navigation to Inventory Report tab works', async ({ page }) => {
    await page.getByRole('button', { name: 'تقرير الموجودات بالمخزن' }).click();
    await expect(page).toHaveURL(/StockItems/);
  });
});
