import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class MasterPage extends BasePage {
  constructor(page: Page, url: string, name: string) {
    super(page, url, name);
  }

  async clickAdd() {
    const button = this.page.getByRole('button', { name: 'إضافة' });
    await button.click();
  }

  async clickEdit(id: string) {
    const row = this.page.getByRole('row').filter({ hasText: id });
    const editButton = row.getByRole('button', { name: 'تعديل' });
    await editButton.click();
  }

  async clickDelete(id: string) {
    const row = this.page.getByRole('row').filter({ hasText: id });
    const deleteButton = row.getByRole('button', { name: 'حذف' });
    await deleteButton.click();
  }
}
