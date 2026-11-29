# Generic Playwright Framework

A reusable, data-driven Playwright testing framework based on JSON config. Can be used for any module in the system by simply changing the config file.

## 📁 Project Structure

```
TestCases/
├── config/
│   └── pages.json          # Main configuration file - change pages here
├── pages/
│   ├── base.page.ts        # Base page with Bug Detection
│   ├── sync.page.ts        # Sync page (e.g., fingerprint)
│   ├── report.page.ts      # Report page (e.g., salary inquiry)
│   ├── master.page.ts      # Master Data page (for future use)
│   ├── list.page.ts        # List page (for future use)
│   └── pageFactory.ts      # Factory Pattern for page creation
├── tests/
│   ├── auth.setup.ts       # Authentication setup
│   └── allPages.spec.ts    # Dynamic tests
└── playwright.config.ts     # Playwright configuration
```

## 🚀 Usage

### 1. Run Authentication (once only)

```bash
npx playwright test --project=setup
```

### 2. Run All Tests

```bash
npx playwright test
```

### 3. Run in UI Mode

```bash
npx playwright test --project=chromium --ui
```

### 4. View HTML Report

```bash
npx playwright show-report
```

## 📝 Adding New Pages

To change modules, simply edit the `config/pages.json` file:

### Example: Sales Module

```json
[
  {
    "name": "Customer Categories",
    "url": "/Sales/CustomerCategories",
    "type": "master",
    "buttons": ["Add Category", "Edit", "Delete"],
    "cards": [],
    "hasSearch": true
  },
  {
    "name": "Sales Returns Without Invoice",
    "url": "/Sales/SalesWithoutInvoice",
    "type": "list",
    "cards": ["Total Returns", "Return Value"],
    "hasTable": true,
    "hasExport": true
  }
]
```

### Supported Page Types

- **sync**: Sync pages (e.g., fingerprint)
- **report**: Report pages (e.g., salary inquiry)
- **master**: Master Data pages (for future use)
- **list**: List pages (for future use)

## 🔍 Features

### 1. Automatic Bug Detection
- ✅ Track API errors (status >= 400)
- ✅ Track JavaScript Console errors
- ✅ Track error messages in Toasts
- ✅ Detailed bug logging with URL and timestamp

### 2. Calculation Validation
- ✅ Validate calculation accuracy in reports
- ✅ Verify cards don't contain 0 when table is empty
- ✅ Check for NaN in numbers

### 3. Unified Authentication
- ✅ Login state saved to `playwright/.auth/user.json`
- ✅ All tests start already logged in
- ✅ No need to repeat login code in every test

### 4. HTML Reporter
- ✅ Interactive HTML report
- ✅ Comprehensive logs for each test
- **Screenshot capture on failure**

## 🎯 Dynamic Tests

For each page in config, the following tests run automatically:

1. **Page opens successfully** - Verify URL
2. **Cards have valid numbers** - Check for 0 or NaN
3. **Search works** - Test search functionality
4. **Filters/Buttons work** - Test buttons and filters
5. **Calculations are correct** - For report pages only
6. **Sync works** - For sync pages only
7. **No errors in page** - Bug Detection

## 🔧 Customization

### Adding a New Page

1. Edit `config/pages.json` and add the new page
2. If it's a new type, create a new Page Class in `pages/`
3. Add the new type in `PageFactory.create()`
4. Run the tests!

### Adding a New Test

Edit `tests/allPages.spec.ts` and add a new test inside the loop:

```typescript
test(`New test`, async ({ page }) => {
  // Test code
});
```

## 📊 Example Output

```
✅ Cards are valid: 8, 18100, 520, 1226.76, 17393.24
✅ Calculations validated successfully
✅ No bugs detected
```

## 🚨 Bug Reporting

When a bug is detected, it will print:

```
🚨 BUG FOUND in [Page Name] - [Reason] - Details: [Details] - URL: [Page URL] - Time: [Timestamp]
```

## 💡 Tips

1. Always run `--project=setup` first before running tests
2. Use `--ui` to run tests in UI Mode
3. Open HTML Report to see failure details
4. Edit only `config/pages.json` to change modules
5. The framework supports both Arabic and English

## 📦 Dependencies

- Playwright
- TypeScript
- Node.js

## 📄 License

MIT
