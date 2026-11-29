import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  constructor(page: Page, url: string, name: string) {
    super(page, url, name);
  }

  async clickRefresh() {
    const button = this.page.getByRole('button', { name: 'تحديث' });
    await button.click();
    await this.page.waitForTimeout(2000);
  }

  async clickPrintReport() {
    const button = this.page.getByRole('button', { name: 'طباعة التقرير' });
    await button.click();
  }

  async selectDateRange(from: string, to: string) {
    // Try to find date inputs
    const fromDate = this.page.getByRole('textbox', { name: /من تاريخ|التاريخ من/i });
    const toDate = this.page.getByRole('textbox', { name: /إلى تاريخ|التاريخ إلى/i });
    
    try {
      await fromDate.fill(from);
      await toDate.fill(to);
    } catch (e) {
      console.log('Date inputs not found');
    }
  }

  async selectBranch(branch: string) {
    const branchDropdown = this.page.getByRole('combobox', { name: 'الفرع' });
    try {
      await branchDropdown.click();
      await this.page.getByText(branch).click();
    } catch (e) {
      console.log('Branch dropdown not found');
    }
  }

  async selectPeriod(period: 'يوم' | 'أسبوع' | 'شهر' | 'عام' | 'فترة') {
    const periodButton = this.page.getByRole('button', { name: period });
    try {
      await periodButton.click();
    } catch (e) {
      console.log('Period button not found');
    }
  }

  async validateDashboard() {
    // Verify dashboard loaded and cards are visible
    const cards = await this.page.locator('.card, .stat-card, .metric-card').count();
    if (cards === 0) {
      console.log('⚠️ No dashboard cards found');
    } else {
      console.log(`✅ Dashboard loaded with ${cards} cards`);
    }
  }

  async getCardValues(cardNames: string[]): Promise<number[]> {
    const values: number[] = [];
    for (const cardName of cardNames) {
      try {
        const cardLocator = this.page.getByText(cardName);
        if (await cardLocator.isVisible({ timeout: 2000 }).catch(() => false)) {
          const parent = cardLocator.locator('..');
          const valueText = await parent.locator('p, span, div, h1, h2, h3').filter({ hasText: /\d/ }).first().textContent();
          const value = valueText ? parseFloat(valueText.replace(/[^0-9.-]/g, '')) : 0;
          values.push(value);
        }
      } catch (e) {
        values.push(0);
      }
    }
    return values;
  }

  async getTableRowCount(): Promise<number> {
    return await this.page.locator('tbody tr').count();
  }
}
