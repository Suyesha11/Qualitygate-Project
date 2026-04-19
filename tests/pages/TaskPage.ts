import { Page, Locator, expect } from '@playwright/test';

export class TaskPage {
  readonly page: Page;
  readonly titleHeader: Locator;
  readonly taskInput: Locator;
  readonly addButton: Locator;
  readonly taskListItems: Locator;

  constructor(page: Page) {
    this.page = page;
    // Defining locators in the constructor keeps them central and easy to update.
    this.titleHeader = page.locator('h1');
    this.taskInput = page.locator('#task-input');
    this.addButton = page.locator('#add-task-btn');
    this.taskListItems = page.locator('#task-list li');
  }

  // Navigation action
  async goto() {
    await this.page.goto('/');
  }

  // Verification action
  async verifyHeader(expectedText: string) {
    await expect(this.titleHeader).toHaveText(expectedText);
  }

  // Business logic action
  async addTask(taskName: string) {
    await this.taskInput.fill(taskName);
    await this.addButton.click();
  }

  // Business logic verification
  async verifyTaskCount(count: number) {
    await expect(this.taskListItems).toHaveCount(count);
  }

  async verifyTaskExists(taskName: string) {
    // Filter the list for the specific task text
    await expect(this.taskListItems.filter({ hasText: taskName })).toBeVisible();
  }
}
