import { test } from '@playwright/test';

test('Select employee name from autocomplete', async ({ page }) => {
  // Login
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  // Navigate to Add User page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser');

 // Fill the Employee Name input
const empInput = page.locator('//input[@placeholder="Type for hints..."]');
await empInput.fill('orange test');


// Wait for any dropdown option to appear
await page.waitForSelector("//div[@role='option']", { state: 'visible', timeout: 7000 });

// Use keyboard to select the first suggestion
await empInput.press('ArrowDown');
await empInput.press('Enter');

  // Optional: verify selection
  const selectedValue = await empInput.inputValue();
  console.log('Selected:', selectedValue);
});