# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.ts >> Task Manager Application - POM & Fixtures >> should intentionally fail to trigger notification
- Location: tests/example.spec.ts:28:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('h1')
Expected: "This Header Does Not Exist"
Received: "Task Manager"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('h1')
    9 × locator resolved to <h1>Task Manager</h1>
      - unexpected value "Task Manager"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Task Manager" [level=1] [ref=e3]
  - generic [ref=e4]:
    - textbox "New task..." [ref=e5]
    - button "Add Task" [ref=e6] [cursor=pointer]
  - list
```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class TaskPage {
  4  |   readonly page: Page;
  5  |   readonly titleHeader: Locator;
  6  |   readonly taskInput: Locator;
  7  |   readonly addButton: Locator;
  8  |   readonly taskListItems: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 |     // Defining locators in the constructor keeps them central and easy to update.
  13 |     this.titleHeader = page.locator('h1');
  14 |     this.taskInput = page.locator('#task-input');
  15 |     this.addButton = page.locator('#add-task-btn');
  16 |     this.taskListItems = page.locator('#task-list li');
  17 |   }
  18 | 
  19 |   // Navigation action
  20 |   async goto() {
  21 |     await this.page.goto('/');
  22 |   }
  23 | 
  24 |   // Verification action
  25 |   async verifyHeader(expectedText: string) {
> 26 |     await expect(this.titleHeader).toHaveText(expectedText);
     |                                    ^ Error: expect(locator).toHaveText(expected) failed
  27 |   }
  28 | 
  29 |   // Business logic action
  30 |   async addTask(taskName: string) {
  31 |     await this.taskInput.fill(taskName);
  32 |     await this.addButton.click();
  33 |   }
  34 | 
  35 |   // Business logic verification
  36 |   async verifyTaskCount(count: number) {
  37 |     await expect(this.taskListItems).toHaveCount(count);
  38 |   }
  39 | 
  40 |   async verifyTaskExists(taskName: string) {
  41 |     // Filter the list for the specific task text
  42 |     await expect(this.taskListItems.filter({ hasText: taskName })).toBeVisible();
  43 |   }
  44 | }
  45 | 
```