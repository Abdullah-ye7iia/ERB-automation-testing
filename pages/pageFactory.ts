import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { SyncPage } from './sync.page';
import { ReportPage } from './report.page';
import { MasterPage } from './master.page';
import { ListPage } from './list.page';
import { FormPage } from './form.page';
import { DashboardPage } from './dashboard.page';

export interface PageData {
  name: string;
  url: string;
  type: 'sync' | 'report' | 'master' | 'list' | 'form' | 'dashboard';
  buttons?: string[];
  cards?: string[];
  hasSearch?: boolean;
  hasCheckboxes?: boolean;
  filters?: string[];
  hasTable?: boolean;
  hasExport?: boolean;
  validation?: string;
}

export class PageFactory {
  static create(page: Page, pageData: PageData): BasePage {
    switch (pageData.type) {
      case 'sync':
        return new SyncPage(page, pageData.url, pageData.name);
      case 'report':
        return new ReportPage(page, pageData.url, pageData.name);
      case 'master':
        return new MasterPage(page, pageData.url, pageData.name);
      case 'list':
        return new ListPage(page, pageData.url, pageData.name);
      case 'form':
        return new FormPage(page, pageData.url, pageData.name);
      case 'dashboard':
        return new DashboardPage(page, pageData.url, pageData.name);
      default:
        return new BasePage(page, pageData.url, pageData.name);
    }
  }
}
