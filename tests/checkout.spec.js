// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

test.describe('End-to-end checkout', () => {
  test('a user can complete a full purchase flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Log in
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // 2. Add products
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    expect(await inventoryPage.getCartCount()).toBe(2);

    // 3. Review cart
    await inventoryPage.openCart();
    expect(await cartPage.getItemCount()).toBe(2);

    // 4. Checkout
    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo('Sparsh', 'Gupta', '462001');
    await expect(checkoutPage.summaryTotal).toBeVisible();

    // 5. Finish and assert confirmation
    await checkoutPage.finish();
    const message = await checkoutPage.getConfirmationMessage();
    expect(message).toBe('Thank you for your order!');
  });
});
