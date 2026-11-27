import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto("https://demoqa.com/");
  await page.getByRole('link', { name: 'Forms' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('link', { name: 'Practice Form' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'First Name' }).fill('Vikash');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Dhakar');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('newbie@gmail.com');
  await page.waitForTimeout(1000);
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9751871682');
  await page.waitForTimeout(1000);
  await page.locator('#dateOfBirthInput').fill('26 Nov 2023');
  await page.waitForTimeout(1000);
  await page.locator("//input[@id='subjectsInput']").fill('Playwright');
  await page.getByRole('checkbox', { name: 'Sports' }).check();
  await page.waitForTimeout(1000);
  await page.getByRole('checkbox', { name: 'Reading' }).check();
  await page.waitForTimeout(1000);
  await page.getByRole('checkbox', { name: 'Music' }).check();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Current Address' }).fill('Deccan gym Khana');
  await page.waitForTimeout(1000);
  await page.locator('.css-8mmkcg').first().click();
  await page.waitForTimeout(1000);
  await page.getByRole('option', { name: 'Haryana' }).click();
  await page.waitForTimeout(1000);
  await page.locator('#react-select-4-input').click();
  await page.waitForTimeout(1000);
  await page.getByRole('option', { name: 'Karnal' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Close' }).click();
  await page.waitForTimeout(1000);
});


