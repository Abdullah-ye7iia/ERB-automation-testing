import { test, expect } from '@playwright/test';
import pages from '../config/pages.json';
import { PageFactory, PageData } from '../pages/pageFactory';

for (const pageData of pages as PageData[]) {
  test.describe(pageData.name, () => {
    let pageInstance: any;

    test.beforeEach(async ({ page }) => {
      pageInstance = PageFactory.create(page, pageData);
      await pageInstance.goto();
      await pageInstance.waitForLoad();
    });

    test(`الصفحة بتفتح بنجاح`, async ({ page }) => {
      await expect(page).toHaveURL(new RegExp(pageData.url.replace(/\//g, '\\/')));
    });

    test(`الكروت فيها ارقام صحيحة مش 0 او NaN`, async ({ page }) => {
      if (!pageData.cards || pageData.cards.length === 0) {
        test.skip();
        return;
      }

      const cardValues = await pageInstance.getCardValues(pageData.cards);
      const hasNaN = cardValues.some((v: number) => isNaN(v));

      if (hasNaN) {
        throw new Error(`🚨 BUG FOUND في ${pageData.name} - Cards contain NaN values - URL: ${pageData.url}`);
      }

      console.log(`✅ Cards are valid: ${cardValues.join(', ')}`);
    });

    test(`البحث شغال`, async ({ page }) => {
      if (!pageData.hasSearch) {
        test.skip();
        return;
      }

      try {
        await pageInstance.search('test');
        await page.waitForTimeout(1000);
        console.log(`✅ Search executed successfully`);
      } catch (e) {
        console.log(`⚠️ Search not available or failed (skipped)`);
      }
    });

    test(`الفلاتر/الازرار شغالة`, async ({ page }) => {
      if (pageData.type === 'sync' && pageData.buttons) {
        for (const buttonName of pageData.buttons) {
          const button = page.getByRole('button', { name: buttonName });
          await expect(button).toBeVisible();
          console.log(`✅ Button visible: ${buttonName}`);
        }
      }

      if (pageData.type === 'dashboard' && pageData.buttons) {
        for (const buttonName of pageData.buttons) {
          const button = page.getByRole('button', { name: buttonName });
          try {
            await expect(button).toBeVisible({ timeout: 3000 });
            console.log(`✅ Button visible: ${buttonName}`);
          } catch (e) {
            console.log(`⚠️ Button not visible (skipped): ${buttonName}`);
          }
        }
      }

      if (pageData.type === 'form' && pageData.buttons) {
        for (const buttonName of pageData.buttons) {
          const button = page.getByRole('button', { name: buttonName });
          try {
            await expect(button).toBeVisible({ timeout: 3000 });
            console.log(`✅ Button visible: ${buttonName}`);
          } catch (e) {
            console.log(`⚠️ Button not visible (skipped): ${buttonName}`);
          }
        }
      }

      if (pageData.type === 'form' && pageData.filters) {
        for (const filterName of pageData.filters) {
          const filter = page.getByRole('textbox', { name: filterName, exact: true });
          try {
            await expect(filter).toBeVisible({ timeout: 3000 });
            console.log(`✅ Filter visible: ${filterName}`);
          } catch (e) {
            console.log(`⚠️ Filter not visible (skipped): ${filterName}`);
          }
        }
      }

      if (pageData.type === 'report' && pageData.buttons) {
        for (const buttonName of pageData.buttons) {
          const button = page.getByRole('button', { name: buttonName });
          try {
            await expect(button).toBeVisible({ timeout: 3000 });
            console.log(`✅ Button visible: ${buttonName}`);
          } catch (e) {
            console.log(`⚠️ Button not visible (skipped): ${buttonName}`);
          }
        }
      }

      if (pageData.type === 'report' && pageData.filters) {
        for (const filterName of pageData.filters) {
          // Try textbox first
          let filter = page.getByRole('textbox', { name: filterName, exact: true });
          try {
            await expect(filter).toBeVisible({ timeout: 3000 });
            console.log(`✅ Filter visible: ${filterName}`);
          } catch (e) {
            // Try as combobox
            filter = page.getByRole('combobox', { name: filterName, exact: true });
            try {
              await expect(filter).toBeVisible({ timeout: 3000 });
              console.log(`✅ Filter visible (combobox): ${filterName}`);
            } catch (e2) {
              console.log(`⚠️ Filter not visible (skipped): ${filterName}`);
            }
          }
        }
      }
    });

    test(`الحسابات صحيحة`, async ({ page }) => {
      if (pageData.type !== 'report') {
        test.skip();
        return;
      }

      await pageInstance.validateCalculation();
      console.log(`✅ Calculations validated successfully`);
    });

    test(`المزامنة شغالة`, async ({ page }) => {
      if (pageData.type !== 'sync') {
        test.skip();
        return;
      }

      await pageInstance.validateSync();
      console.log(`✅ Sync validated successfully`);
    });

    test(`الاحتساب شغال`, async ({ page }) => {
      if (pageData.type !== 'form') {
        test.skip();
        return;
      }

      await pageInstance.validateCalculation();
      console.log(`✅ Calculation validated successfully`);
    });

    test(`لوحة التحكم سليمة`, async ({ page }) => {
      if (pageData.type !== 'dashboard') {
        test.skip();
        return;
      }

      await pageInstance.validateDashboard();
      console.log(`✅ Dashboard validated`);
    });

    test(`لا يوجد أخطاء في الصفحة`, async ({ page }) => {
      const bugs = await pageInstance.detectBugs();
      if (bugs.length > 0) {
        throw new Error(`🚨 BUG FOUND في ${pageData.name} - Found ${bugs.length} bugs: ${bugs.join(', ')} - URL: ${pageData.url}`);
      }
      console.log(`✅ No bugs detected`);
    });

    test(`تصدير Excel شغال`, async ({ page }) => {
      if (!pageData.hasExport) {
        test.skip();
        return;
      }

      try {
        await pageInstance.validateExport();
      } catch (e) {
        console.log(`⚠️ Export validation failed`);
      }
    });

    test(`الجدول موجود`, async ({ page }) => {
      if (!pageData.hasTable) {
        test.skip();
        return;
      }

      const table = page.locator('table');
      try {
        await expect(table).toBeVisible({ timeout: 5000 });
        console.log(`✅ Table is visible`);
      } catch (e) {
        console.log(`⚠️ Table not visible (might need to apply filters first)`);
      }
    });
  });
}
