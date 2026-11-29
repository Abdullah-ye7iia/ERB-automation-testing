import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly showPasswordButton: Locator;
  readonly usernameInput: Locator;
  readonly quickLoginHeading: Locator;
  readonly userButton: Locator;
  readonly loginHeading: Locator;
  readonly homeBranchButton: Locator;
  readonly navigationMenu: Locator;
  readonly homeButton: Locator;
  readonly marketersAccountsButton: Locator;
  readonly warehousesButton: Locator;
  readonly warehousesHeading: Locator;
  readonly descriptionButton: Locator;
  readonly tableRow: Locator;
  readonly productInput: Locator;
  readonly filterButton: Locator;
  readonly searchButton: Locator;
  readonly trendingUpRow: Locator;

  constructor(page: Page) {
    this.page = page;
    this.showPasswordButton = page.getByRole('button', { name: 'إظهار كلمة المرور' });
    this.usernameInput = page.getByRole('textbox', { name: 'اسم المستخدم' });
    this.quickLoginHeading = page.getByRole('heading', { name: 'تسجيل دخول سريع' });
    this.userButton = page.getByRole('button', { name: 'خا خالد الهاشمي @خالد' });
    this.loginHeading = page.getByRole('heading', { name: 'تسجيل الدخول' });
    this.homeBranchButton = page.getByRole('button', { name: 'home فرع طرابلس chevron_left' });
    this.navigationMenu = page.getByRole('navigation', { name: 'قائمة الوحدات' });
    this.homeButton = page.locator('#sidebar-erp-shell').getByRole('button').filter({ hasText: 'home' });
    this.marketersAccountsButton = page.getByRole('button', { name: 'حسابات المسوقين حسابات المسوقين list 3 قائمة chevron_left' });
    this.warehousesButton = page.getByRole('button', { name: 'المخازن المخازن list 2 قائمة' });
    this.warehousesHeading = page.getByRole('heading', { name: 'المخازن / المعاملات اليومية / لوحة التحكم المخازن' });
    this.descriptionButton = page.getByRole('button').filter({ hasText: 'description' });
    this.tableRow = page.getByRole('row', { name: 'تكبير الجدول كود الصنف شفرة الصنف اسم الصنف الكمية المباعة خلال الفترة الإجمالي ' });
    this.productInput = page.getByRole('textbox', { name: 'الصنف' });
    this.filterButton = page.getByRole('button', { name: 'filter_alt_off مسح' });
    this.searchButton = page.getByRole('button', { name: 'search بحث' });
    this.trendingUpRow = page.getByRole('row', { name: 'trending_up' });
  }

  async goto() {
    await this.page.goto('https://kothban-test.mostanad.ly/login');
  }

  async clickUsernameInput() {
    await this.usernameInput.click();
  }

  async selectUser() {
    await this.userButton.click();
  }

  async clickHomeBranchButton() {
    await this.homeBranchButton.click();
  }

  async clickHomeButton() {
    await this.homeButton.click();
  }

  async clickWarehousesButton() {
    await this.warehousesButton.click();
  }

  async clickDescriptionButton() {
    await this.descriptionButton.click();
  }

  async clickProductInput() {
    await this.productInput.click();
  }

  async fillProductInput(value: string) {
    await this.productInput.fill(value);
  }

  async doubleClickProductInput() {
    await this.productInput.dblclick();
  }

  async clickEmptyButton() {
    await this.page.getByRole('button').filter({ hasText: /^$/ }).click();
  }

  async clickFirstEmptyButton() {
    await this.page.getByRole('button').filter({ hasText: /^$/ }).first().click();
  }

  async selectProduct(productName: string) {
    await this.page.getByText(productName).click();
  }

  async clickSearchButton() {
    await this.searchButton.click();
  }
}
