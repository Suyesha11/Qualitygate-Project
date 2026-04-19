import { test as base } from '@playwright/test';
import { TaskPage } from '../pages/TaskPage';

// Declare the types of your fixtures.
type MyFixtures = {
  taskPage: TaskPage;
};

// Extend the base test object with our custom fixtures.
export const test = base.extend<MyFixtures>({
  
  // This fixture instantiates the TaskPage so tests don't have to.
  // It's lazy-loaded: it only runs if a test actually requests 'taskPage'.
  taskPage: async ({ page }, use) => {
    const taskPage = new TaskPage(page);
    // You can also add pre-requisite logic here (e.g. logging in before providing the page)
    
    // Pass the initialized page object to the test
    await use(taskPage);
    
    // You can add teardown logic here after `use()` finishes if needed.
  },
  
});

// Re-export expect so we can just import from this file in our tests
export { expect } from '@playwright/test';
