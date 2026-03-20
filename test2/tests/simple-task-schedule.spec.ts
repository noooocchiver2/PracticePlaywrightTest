import { test, expect } from '@playwright/test';

const baseUrl = 'https://simple-task-schedule-384322820926.us-west1.run.app/';

const cleanFileName = (name: string): string => name.replace(/[^a-z0-9_\-]/gi, '_').substring(0, 200);

test.describe('Simple Task Schedule UI (test2)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(baseUrl);
  });

  test.afterEach(async ({ page }, testInfo) => {
    const fileName = `test2-${cleanFileName(testInfo.title)}.png`;
    await page.screenshot({ path: `./test2/screenshots/${fileName}`, fullPage: true });
    await testInfo.attach('screenshot', { path: `./test2/screenshots/${fileName}`, contentType: 'image/png' });
  });

  test('1. displays the main sections and buttons', async ({ page }) => {
    await expect(page).toHaveTitle(/My Google AI Studio App/);
    await expect(page.getByRole('heading', { name: 'Simple Task Schedule' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'New Task' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Invite Members' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ToDo' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Doing' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Done' })).toBeVisible();
  });

  test('2. opens New Task modal with fields and controls', async ({ page }) => {
    await page.getByRole('button', { name: 'New Task' }).click();

    await expect(page.getByRole('heading', { name: 'New Task' })).toBeVisible();
    await expect(page.getByPlaceholder('Task title')).toBeVisible();
    await expect(page.getByPlaceholder('Add details...')).toBeVisible();
    await expect(page.getByPlaceholder('Name')).toBeVisible();
    await expect(page.locator('input[type="date"]')).toBeVisible();
    await expect(page.locator('select')).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  });

  test('3. status and label selects contain expected options', async ({ page }) => {
    await page.getByRole('button', { name: 'New Task' }).click();

    const statusSelect = page.locator('select').nth(0);
    const labelSelect = page.locator('select').nth(1);

    const statusOptions = await statusSelect.locator('option').allTextContents();
    const labelOptions = await labelSelect.locator('option').allTextContents();

    expect(statusOptions).toEqual(expect.arrayContaining(['ToDo', 'Doing', 'Done']));
    expect(labelOptions).toEqual(expect.arrayContaining(['None', 'Bug', 'Feature', 'Enhancement', 'Documentation']));
  });

  test('4. can add a task through New Task modal and task is visible', async ({ page }) => {
    await page.getByRole('button', { name: 'New Task' }).click();

    const taskTitle = `Auto E2E Task (test2) ${Date.now()}`;
    await page.getByPlaceholder('Task title').fill(taskTitle);
    await page.getByPlaceholder('Add details...').fill('This task was added by Playwright test2.');
    await page.getByPlaceholder('Name').fill('TestUser2');

    const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const dueDateValue = dueDate.toISOString().split('T')[0];
    await page.locator('input[type="date"]').fill(dueDateValue);

    const selects = page.locator('select');
    await selects.nth(0).selectOption('Doing');
    await selects.nth(1).selectOption('Feature');

    await page.getByRole('button', { name: 'Save' }).click();

    const taskCard = page.locator('h3', { hasText: taskTitle }).last();
    await expect(taskCard).toBeVisible();
  });

  test('5. cancel button closes New Task modal without creating task', async ({ page }) => {
    await page.getByRole('button', { name: 'New Task' }).click();
    await page.getByPlaceholder('Task title').fill('Temp Cancel Task');

    await page.getByRole('button', { name: 'Cancel' }).click();

    await expect(page.getByRole('button', { name: 'Save' })).toBeHidden();
    await expect(page.getByText('Temp Cancel Task')).not.toBeVisible();
  });

  test('6. Save action without title should keep modal open or show validation', async ({ page }) => {
    await page.getByRole('button', { name: 'New Task' }).click();
    await page.getByPlaceholder('Add details...').fill('No title case');
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await expect(page.getByPlaceholder('Task title')).toHaveValue('');
    await expect(page.getByRole('button', { name: 'No title case' })).toHaveCount(0);
  });

  test('7. existing baseline tasks and cards are displayed in each column', async ({ page }) => {
    await expect(page.getByRole('button', { name: /Implement Login Feature/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Add Dark Mode/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Fix Header Styling/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Write API Documentation/ })).toBeVisible();
  });

  test('8. task dragging between columns', async ({ page }) => {
    const source = page.getByRole('button', { name: /Implement Login Feature/ }).first();
    const targetColumn = page.getByRole('heading', { name: 'Doing' });

    await source.dragTo(targetColumn);

    await expect(page.getByRole('button', { name: /Implement Login Feature/ })).toBeVisible();
  });

  test('9. Invite Members button click is handled without error', async ({ page }) => {
    await page.getByRole('button', { name: 'Invite Members' }).click();
    await expect(page.getByRole('button', { name: 'Invite Members' })).toBeVisible();
  });
});