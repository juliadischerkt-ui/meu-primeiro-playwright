import { test, expect } from '@playwright/test';
 
test.describe('compra', () => {
   test.beforeEach (async ({ page }) => {
  await page.goto('/'); 
   await page.getByTestId('username').fill('standard_user');
   await page.getByTestId('password').fill('secret_sauce');
   await page.getByTestId('login-button' ).click();
  });

test('entra com usuário e senha', async ({ page }) => {
   await expect(page).toHaveURL(/inventory/);
   await expect(page.getByText('Sauce Labs Backpack')).toContainText('Backpack');
   await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(6);
 }); 

 test('compra uma mochila do começo ao fim', async ({ page }) => {
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click()
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Maria');
  await page.getByTestId('lastName').fill('Silva');
  await page.getByTestId('postalCode').fill('88000-000');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
 });
});
