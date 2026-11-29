import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ListPage extends BasePage {
  constructor(page: Page, url: string, name: string) {
    super(page, url, name);
  }

  async filterByStatus(status: string) {
    const statusFilter = this.page.getByRole('textbox', { name: 'الحالة' });
    await statusFilter.fill(status);
  }

  async applyFilter() {
    const button = this.page.getByRole('button', { name: 'تطبيق' });
    await button.click();
  }

  async getRowCount(): Promise<number> {
    return await this.page.locator('tbody tr').count();
  }
}
