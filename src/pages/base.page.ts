import { expect, type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  protected async fill(locator: Locator, value: string): Promise<void> {
    await expect(locator).toBeEditable();
    await locator.fill(value);
  }

  protected async click(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled();
    await locator.click();
  }
}
