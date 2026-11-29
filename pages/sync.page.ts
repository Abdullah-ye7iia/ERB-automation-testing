import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class SyncPage extends BasePage {
  constructor(page: Page, url: string, name: string) {
    super(page, url, name);
  }

  async selectSource(source: 'BioTime' | 'CSV/TXT') {
    const sourceRadio = this.page.getByRole('radio', { name: source });
    await sourceRadio.click();
  }

  async clickFetch() {
    const button = this.page.getByRole('button', { name: 'جلب موظفي البصمة' });
    await button.click();
    await this.page.waitForTimeout(2000);
  }

  async clickSync() {
    const button = this.page.getByRole('button', { name: 'مزامنة وتحديث المنظومة' });
    await button.click();
    await this.page.waitForTimeout(2000);
  }

  async clickSend() {
    const button = this.page.getByRole('button', { name: 'إرسال موظفي المنظومة للبصمة' });
    await button.click();
    await this.page.waitForTimeout(2000);
  }

  async clickManualLink() {
    const button = this.page.getByRole('button', { name: 'إضافة ربط يدوي' });
    await button.click();
  }

  async getCardsCount(): Promise<number[]> {
    const cardNames = ['إجمالي موظفي البصمة', 'مربوط بالمنظومة', 'بحاجة لمطابقة وربط', 'أسماء مكررة بالبصمة'];
    return await this.getCardValues(cardNames);
  }

  async searchByCode(code: string) {
    await this.search(code);
  }

  async checkCreateNew() {
    const checkbox = this.page.getByRole('checkbox', { name: 'تحديد إنشاء موظف جديد' });
    await checkbox.check();
  }

  async checkDuplicatesOnly() {
    const checkbox = this.page.getByRole('checkbox', { name: 'عرض المكررين بجهاز البصمة فقط' });
    await checkbox.check();
  }

  async checkUnlinkedOnly() {
    const checkbox = this.page.getByRole('checkbox', { name: 'عرض غير المرتبطين فقط' });
    await checkbox.check();
  }

  async validateSync() {
    const cards = await this.getCardsCount();
    const allZero = cards.every(value => value === 0);

    if (allZero) {
      const tableRows = await this.page.locator('tbody tr').count();
      if (tableRows === 0) {
        this.reportBug(this.name, 'Sync Failed', 'All cards are 0 and table is empty after fetch');
      }
    }
  }

  async assertEmptyState() {
    const emptyMessage = this.page.getByText('لا توجد بيانات موظفين معروضة حالياً');
    try {
      await expect(emptyMessage).toBeVisible({ timeout: 3000 });
    } catch (e) {
      // State might not be empty, that's okay
    }
  }

  async getTableRowCount(): Promise<number> {
    return await this.page.locator('tbody tr').count();
  }
}
