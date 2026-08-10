import { test as base } from '@playwright/test';
import { getOrangeHrmCredentials } from '../config/environment';
import { LoginPage } from '../pages/login.page';
import { EmployeePage } from '../pages/employee.page';

type AppFixtures = {
  loginPage: LoginPage;
  authenticatedEmployeePage: EmployeePage;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  authenticatedEmployeePage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const credentials = getOrangeHrmCredentials();

    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.expectDashboard();

    await use(new EmployeePage(page));
  }
});

export { expect } from '@playwright/test';
