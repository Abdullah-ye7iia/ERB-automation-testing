import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly url: string;
  readonly name: string;

  constructor(page: Page, url: string, name: string) {
    this.page = page;
    this.url = url;
    this.name = name;
  }

  async goto() {
    await this.page.goto(`https://kothban-test.mostanad.ly${this.url}`);
  }

  async detectBugs() {
    const bugs: string[] = [];

    // Track API errors
    this.page.on('response', async (response) => {
      const status = response.status();
      if (status >= 400) {
        const bugMsg = `🚨 BUG FOUND: API ${response.url()} failed with ${status}`;
        console.log(bugMsg);
        bugs.push(bugMsg);
      }
    });

    // Track console errors
    this.page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const bugMsg = `🚨 BUG FOUND: JS Error ${msg.text()}`;
        console.log(bugMsg);
        bugs.push(bugMsg);
      }
    });

    // Track toast errors (wait a bit for toasts to appear)
    await this.page.waitForTimeout(1000);
    try {
      const toastLocator = this.page.getByText(/خطأ|فشل|Error/);
      if (await toastLocator.isVisible({ timeout: 1000 }).catch(() => false)) {
        const toastText = await toastLocator.textContent();
        const bugMsg = `🚨 BUG FOUND: Toast Error - ${toastText}`;
        console.log(bugMsg);
        bugs.push(bugMsg);
      }
    } catch (e) {
      // Ignore if no toast found
    }

    return bugs;
  }

  reportBug(pageName: string, reason: string, details: string) {
    const bugMsg = `🚨 BUG FOUND في [${pageName}] - [${reason}] - Details: [${details}] - URL: ${this.page.url()} - Time: ${new Date().toISOString()}`;
    console.log(bugMsg);
    throw new Error(bugMsg);
  }

  async waitForLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async getCardValues(cardNames: string[]): Promise<number[]> {
    const values: number[] = [];
    for (const cardName of cardNames) {
      try {
        const cardLocator = this.page.getByText(cardName);
        const parent = cardLocator.locator('..');
        // Try to find value in various elements
        const valueText = await parent.locator('p, span, div, td').filter({ hasText: /\d/ }).first().textContent();
        const value = valueText ? parseFloat(valueText.replace(/[^0-9.-]/g, '')) : 0;
        values.push(value);
      } catch (e) {
        values.push(0);
      }
    }
    return values;
  }

  async search(keyword: string) {
    const searchInput = this.page.getByRole('textbox', { name: /بحث|بحث|Search/i });
    try {
      await searchInput.fill(keyword);
      await searchInput.press('Enter');
    } catch (e) {
      // Search might not be available, that's okay
      console.log('Search input not found');
    }
  }

  async getTableRowCount(): Promise<number> {
    try {
      return await this.page.locator('tbody tr').count();
    } catch (e) {
      return 0;
    }
  }

  async validateCalculation() {
    // Default implementation - override in subclasses
    console.log('Calculation validation not implemented for this page type');
  }

  async validateDashboard() {
    // Default implementation - override in DashboardPage
    console.log('Dashboard validation not implemented for this page type');
  }
}
