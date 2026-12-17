import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('button', { name: 'APIs list for practice' }).click();
  await page.getByRole('link', { name: 'API Testing Course', exact: true }).click();
  await page.locator('#hd-modal-background').click();
  await page.getByRole('link', { name: 'API 1: Get All Products List' }).click();
  await page.getByRole('link', { name: 'API 2: POST To All Products' }).click();
  await page.getByRole('link', { name: 'API 14: GET user account' }).click();
  await page.locator('div').filter({ hasText: 'API 10: POST To Verify Login' }).nth(3).click();
  await page.getByRole('link', { name: 'API 7: POST To Verify Login' }).click();
  await page.locator('div').filter({ hasText: 'API 11: POST To Create/' }).nth(3).click();
  await page.getByRole('link', { name: 'API 10: POST To Verify Login' }).click();
  await page.getByRole('link', { name: 'API 9: DELETE To Verify Login' }).click();
  await page.getByRole('link', { name: 'API 8: POST To Verify Login' }).click();
  await page.getByRole('link', { name: 'API 8: POST To Verify Login' }).click();
});

test('test recording test2' ,async({page}) => {
await page.goto('https://automationexercise.com/');
await page.getByRole('link', { name: ' Test Cases' }).click();
await page.locator('div').filter({ hasText: 'Test Case 4: Logout User' }).nth(3).click();
await page.getByRole('link', { name: 'Test Case 1: Register User' }).click();
await page.locator('#collapse1').getByText('Launch browser').click();
await page.getByRole('link', { name: 'Test Case 2: Login User with' }).click();
await page.getByRole('link', { name: 'Test Case 13: Verify Product' }).click();
await page.getByRole('link', { name: 'Test Case 11: Verify' }).click();
});
