import path from 'node:path';
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';
import type { EmployeeData } from '../models/employee';

interface CreateEmployeeOptions {
  photoPath?: string;
}

export class EmployeePage extends BasePage {
  private readonly pimMenu: Locator;
  private readonly addEmployeeLink: Locator;
  private readonly firstNameInput: Locator;
  private readonly middleNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly employeeIdInput: Locator;
  private readonly createLoginSwitch: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly saveButton: Locator;
  private readonly fileInput: Locator;
  private readonly personalDetailsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee' });
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIdInput = page.getByText('Employee Id', { exact: true }).locator('../..').getByRole('textbox');
    this.createLoginSwitch = page.locator('.oxd-switch-input');
    this.usernameInput = page.getByText('Username', { exact: true }).locator('../..').getByRole('textbox');
    this.passwordInput = page.getByText('Password', { exact: true }).locator('../..').getByRole('textbox');
    this.confirmPasswordInput = page.getByText('Confirm Password', { exact: true }).locator('../..').getByRole('textbox');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.fileInput = page.locator('input[type="file"]');
    this.personalDetailsHeading = page.getByRole('heading', { name: 'Personal Details' });
  }

  async openAddEmployee(): Promise<void> {
    await this.click(this.pimMenu);
    await this.click(this.addEmployeeLink);
    await expect(this.page).toHaveURL(/pim\/addEmployee/);
  }

  async fillEmployee(data: EmployeeData): Promise<void> {
    await this.fill(this.firstNameInput, data.firstName);
    await this.fill(this.middleNameInput, data.middleName);
    await this.fill(this.lastNameInput, data.lastName);

    if (data.employeeId) {
      await this.fill(this.employeeIdInput, data.employeeId);
    }
  }

  async enableLoginDetails(): Promise<void> {
    await this.click(this.createLoginSwitch);
    await expect(this.usernameInput).toBeVisible();
  }

  async fillLoginDetails(data: EmployeeData): Promise<void> {
    await this.fill(this.usernameInput, data.username);
    await this.fill(this.passwordInput, data.password);
    await this.fill(this.confirmPasswordInput, data.password);
  }

  async uploadPhoto(relativePath = 'test-data/images/photoEmployee.jpg'): Promise<void> {
    await this.fileInput.setInputFiles(path.resolve(relativePath));
  }

  async save(): Promise<void> {
    await this.click(this.saveButton);
  }

  async expectCreatedSuccessfully(): Promise<void> {
    await expect(this.page).toHaveURL(/pim\/viewPersonalDetails\/empNumber/);
    await expect(this.personalDetailsHeading).toBeVisible();
  }

  async createEmployee(data: EmployeeData, options: CreateEmployeeOptions = {}): Promise<void> {
    await this.openAddEmployee();
    await this.fillEmployee(data);

    if (options.photoPath) {
      await this.uploadPhoto(options.photoPath);
    }

    await this.enableLoginDetails();
    await this.fillLoginDetails(data);
    await this.save();
    await this.expectCreatedSuccessfully();
  }
}
