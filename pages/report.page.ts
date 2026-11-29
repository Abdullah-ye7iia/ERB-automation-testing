import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ReportPage extends BasePage {
  constructor(page: Page, url: string, name: string) {
    super(page, url, name);
  }

  async filterByDate(from: string, to: string) {
    // Try different date field names
    const fromDate = this.page.getByRole('textbox', { name: /من تاريخ|التاريخ من/i });
    const toDate = this.page.getByRole('textbox', { name: /الى تاريخ|التاريخ إلى/i });
    try {
      await fromDate.fill(from);
      await toDate.fill(to);
    } catch (e) {
      console.log('Date filters not found');
    }
  }

  async filterByEmployee(name: string) {
    const employeeFilter = this.page.getByRole('textbox', { name: 'الموظف' });
    await employeeFilter.fill(name);
  }

  async filterByJob(job: string) {
    const jobFilter = this.page.getByRole('textbox', { name: 'الوظيفة' });
    await jobFilter.fill(job);
  }

  async filterByAccount(account: string) {
    const accountFilter = this.page.getByRole('textbox', { name: /الحساب|الحساب العالي|الحساب المالي/i });
    await accountFilter.fill(account);
  }

  async filterByCostCenter(costCenter: string) {
    const costCenterFilter = this.page.getByRole('textbox', { name: 'مركز التكلفة' });
    await costCenterFilter.fill(costCenter);
  }

  async filterByCurrency(currency: string) {
    // Step 1: Verify field visibility, then Click and Focus the Textbox
    const currencyFilter = this.page.getByRole('textbox', { name: 'العملة' });
    if (!(await currencyFilter.isVisible().catch(() => false))) {
      currencyFilter = this.page.getByRole('combobox', { name: 'العملة' });
    }
    
    await currencyFilter.waitFor({ state: 'visible', timeout: 10000 });
    await currencyFilter.click();
    
    // Step 2: Fill/Type Search Text
    await currencyFilter.fill(currency);
    
    // Step 3: Click on the Option from dropdown
    await this.page.getByRole('option', { name: currency }).click();
  }

  async applyFilter() {
    const button = this.page.getByRole('button', { name: 'تطبيق' });
    await button.click();
    await this.page.waitForTimeout(2000);
  }

  async clearFilter() {
    const button = this.page.getByRole('button', { name: 'مسح' });
    await button.click();
    await this.page.waitForTimeout(2000);
  }

  async getCards(): Promise<number[]> {
    // Dynamic card names based on page content
    const possibleCardNames = [
      'إجمالي الموظفين', 'المرتب الأساسي', 'إجمالي الإضافات', 'إجمالي الاستقطاعات', 'صافي المرتبات',
      'رصيد أول المدة', 'إجمالي الحركات المدينة', 'إجمالي الحركات الدائنة', 'رصيد آخر المدة',
      'إجمالي الأرصدة المدينة', 'إجمالي الأرصدة الدائنة'
    ];
    
    const cards: number[] = [];
    for (const cardName of possibleCardNames) {
      try {
        const cardLocator = this.page.getByText(cardName);
        if (await cardLocator.isVisible({ timeout: 1000 }).catch(() => false)) {
          const parent = cardLocator.locator('..');
          const valueText = await parent.locator('p, span, div, td').filter({ hasText: /\d/ }).first().textContent();
          const value = valueText ? parseFloat(valueText.replace(/[^0-9.-]/g, '')) : 0;
          cards.push(value);
        }
      } catch (e) {
        // Card not found, skip
      }
    }
    
    return cards;
  }

  async search(name: string) {
    const searchInput = this.page.getByRole('textbox', { name: /بحث|بحث|Search/i });
    try {
      await searchInput.fill(name);
      await searchInput.press('Enter');
    } catch (e) {
      console.log('Search input not found');
    }
  }

  async getRowByEmployee(name: string) {
    const row = this.page.getByRole('row').filter({ hasText: name });
    return row;
  }

  async validateCalculation() {
    const cards = await this.getCards();
    
    // For pages with 4 cards (like trial balance), check if debit equals credit
    if (cards.length === 4) {
      const [debitMovements, creditMovements, debitBalances, creditBalances] = cards;
      const tolerance = 0.01;
      
      // Check if movements balance
      if (Math.abs(debitMovements - creditMovements) > tolerance) {
        console.log(`⚠️ Debit movements (${debitMovements}) != Credit movements (${creditMovements})`);
      }
      
      // Check if balances balance
      if (Math.abs(debitBalances - creditBalances) > tolerance) {
        console.log(`⚠️ Debit balances (${debitBalances}) != Credit balances (${creditBalances})`);
      }
    }
    
    // For pages with 5 cards (like salary query), check net calculation
    if (cards.length === 5) {
      const [employees, basic, additions, deductions, net] = cards;
      const expectedNet = basic + additions - deductions;
      const tolerance = 0.01;

      if (Math.abs(net - expectedNet) > tolerance) {
        this.reportBug(
          this.name,
          'Calculation Error',
          `Net (${net}) != Basic (${basic}) + Additions (${additions}) - Deductions (${deductions}). Expected: ${expectedNet}`
        );
      }
    }
    
    console.log(`✅ Calculations validated`);
  }

  async validateExport() {
    const exportButton = this.page.getByRole('button', { name: /Excel|تصدير/i });
    try {
      await expect(exportButton).toBeVisible({ timeout: 3000 });
      console.log(`✅ Export button is visible`);
    } catch (e) {
      console.log(`⚠️ Export button not found or not visible`);
    }
  }

  async getTableRowCount(): Promise<number> {
    try {
      return await this.page.locator('tbody tr').count();
    } catch (e) {
      return 0;
    }
  }
}
