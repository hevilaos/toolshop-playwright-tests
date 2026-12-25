import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

Given('the product details page for {string} is displayed', async ({ page }, productName: string) => {
  await page.goto('/');
  await page.getByText(productName, { exact: true }).click();
  await expect(page.getByRole('heading', { name: productName, exact: true })).toBeVisible();
});

When('the product is added to the cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
});

Then('{string} should appear in the cart', async ({ page }, productName: string) => {
  await page.locator('[data-test="nav-cart"]').click();
  await expect(page.getByText(productName, { exact: true })).toBeVisible();
});