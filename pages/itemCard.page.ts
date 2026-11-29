import { Page, Locator } from '@playwright/test';

export class ItemCardPage {
  readonly page: Page;
  
  // Header elements
  readonly companyName: Locator;
  readonly itemCardTab: Locator;

  // Action buttons
  readonly printButton: Locator;
  readonly refreshButton: Locator;
  readonly searchIconButton: Locator;
  
  // Report section
  readonly reportTitle: Locator;
  
  // Filter section
  readonly searchInput: Locator;
  readonly warehouseDropdown: Locator;
  readonly itemCategoryDropdown: Locator;
  readonly itemDropdown: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly showUpdateButton: Locator;
  readonly printReportButton: Locator;
  readonly applyButton: Locator;
  readonly clearButton: Locator;
  readonly movementsCount: Locator;

  // Table elements
  readonly table: Locator;
  readonly documentDateColumn: Locator;
  readonly documentNumberColumn: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Header elements
    this.companyName = page.getByText('شركة الكثبان الذهبية');
    this.itemCardTab = page.getByRole('button', { name: 'كارت الصنف' });

    // Action buttons
    this.printButton = page.getByRole('button', { name: 'print expand_more' });
    this.refreshButton = page.getByRole('button', { name: 'refresh' });
    this.searchIconButton = page.getByRole('button', { name: 'search', description: 'بحث (F3)' });

    // Report section
    this.reportTitle = page.getByText('بطاقة حركة وأرصدة الصنف ومتابعة الوارد والمنصرف بالمخزن');

    // Filter section
    this.searchInput = page.getByRole('textbox', { name: 'بحث في الحركات' });
    this.warehouseDropdown = page.getByRole('textbox', { name: 'المخزن' });
    this.itemCategoryDropdown = page.getByRole('textbox', { name: 'التصنيف' });
    this.itemDropdown = page.getByRole('textbox', { name: 'الصنف' });
    this.fromDateInput = page.locator('input[type="date"]').first();
    this.toDateInput = page.locator('input[type="date"]').nth(1);
    this.showUpdateButton = page.getByRole('button', { name: 'عرض / تحديث' });
    this.printReportButton = page.getByRole('button', { name: 'طباعة التقرير' });
    this.applyButton = page.getByRole('button', { name: 'search تطبيق' });
    this.clearButton = page.getByRole('button', { name: 'filter_alt_off مسح' });
    this.movementsCount = page.locator('span').filter({ hasText: /حركة/ });
    
    // Table elements
    this.table = page.locator('table');
    this.documentDateColumn = page.getByRole('button', { name: 'تاريخ المستند' });
    this.documentNumberColumn = page.getByRole('button', { name: 'رقم المستند' });
  }

  async goto() {
    await this.page.goto('https://kothban-test.mostanad.ly/Inventory/ItemCard');
  }

  async selectItemCardTab() {
    await this.itemCardTab.click();
  }

  async searchMovements(searchTerm: string) {
    await this.searchInput.fill(searchTerm);
    await this.applyButton.click();
  }

  async selectWarehouse(warehouseName: string) {
    // Step 1: Verify field visibility, then Click and Focus the Textbox
    await this.warehouseDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.warehouseDropdown.click();
    
    // Step 2: Fill/Type Search Text
    await this.warehouseDropdown.fill(warehouseName);
    
    // Step 3: Click on the Option from dropdown
    const option = this.page.getByRole('option', { name: warehouseName });
    if (await option.isVisible().catch(() => false)) {
      await option.click();
    } else {
      // Fallback to text-based selection
      await this.page.getByText(warehouseName).click();
    }
  }

  async selectItemCategory(categoryName: string) {
    // Step 1: Verify field visibility, then Click and Focus the Textbox
    await this.itemCategoryDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.itemCategoryDropdown.click();
    
    // Step 2: Fill/Type Search Text
    await this.itemCategoryDropdown.fill(categoryName);
    
    // Step 3: Click on the Option from dropdown
    const option = this.page.getByRole('option', { name: categoryName });
    if (await option.isVisible().catch(() => false)) {
      await option.click();
    } else {
      // Fallback to text-based selection
      await this.page.getByText(categoryName).click();
    }
  }

  async selectItem(itemName: string) {
    // Step 1: Verify field visibility, then Click and Focus the Textbox
    await this.itemDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.itemDropdown.click();
    
    // Step 2: Fill/Type Search Text
    await this.itemDropdown.fill(itemName);
    
    // Step 3: Click on the Option from dropdown
    const option = this.page.getByRole('option', { name: itemName });
    if (await option.isVisible().catch(() => false)) {
      await option.click();
    } else {
      // Fallback to text-based selection
      await this.page.getByText(itemName).click();
    }
  }

  async setFromDate(date: string) {
    await this.fromDateInput.fill(date);
  }

  async setToDate(date: string) {
    await this.toDateInput.fill(date);
  }

  async clickShowUpdate() {
    await this.showUpdateButton.click();
  }

  async clickPrintReport() {
    await this.printReportButton.click();
  }

  async clickApply() {
    await this.applyButton.click();
  }

  async clickClear() {
    await this.clearButton.click();
  }

  async clickRefresh() {
    await this.refreshButton.click();
  }

  async clickPrint() {
    await this.printButton.click();
  }

  async getMovementsCount(): Promise<string> {
    const text = await this.movementsCount.textContent();
    return text || '';
  }

  async getTableRowCount(): Promise<number> {
    const rows = await this.page.locator('tbody tr').count();
    return rows;
  }
}
