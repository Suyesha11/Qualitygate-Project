// Notice we import 'test' and 'expect' from our custom fixture file now, not '@playwright/test'
import { test, expect } from './fixtures/base';

test.describe('Task Manager Application - POM & Fixtures', () => {
  
  // Notice we now destructure 'taskPage' right out of the test context!
  test('should load the homepage and show correct title', async ({ taskPage, page }) => {
    await taskPage.goto();
    
    // We can still use the raw 'page' if we want generic assertions
    await expect(page).toHaveTitle(/QualityGate App/);
    
    // But we use the POM for domain-specific assertions
    await taskPage.verifyHeader('Task Manager');
  });

  test('should add a new task successfully', async ({ taskPage }) => {
    await taskPage.goto();
    
    // Notice how clean and readable this test is now!
    // No CSS selectors, just business logic.
    await taskPage.addTask('Refactor with POM');
    
    await taskPage.verifyTaskCount(1);
    await taskPage.verifyTaskExists('Refactor with POM');
  });

  test('should intentionally fail to trigger notification', async ({ taskPage }) => {
    // This simulates a bug in the application or pipeline
    await taskPage.goto();
    // Intentionally looking for something that doesn't exist
    await taskPage.verifyHeader('This Header Does Not Exist');
  });

});

test.describe('API Testing', () => {
  
  test('should check API status', async ({ request }) => {
    const response = await request.get('/api/status');
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.status).toBe('ok');
    expect(body).toHaveProperty('timestamp');
  });

  test('should create a task via API', async ({ request }) => {
    const response = await request.post('/api/tasks', {
      data: { title: 'Direct API Task' }
    });
    
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('Direct API Task');
    expect(body.completed).toBe(false);
  });
  
});
