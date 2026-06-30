// @ts-check

/**
 * Page Object for the shopping cart page.
 */
export class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async getItemCount() {
    return this.cartItems.count();
  }

  /** @param {string} productName */
  async hasItem(productName) {
    return (await this.cartItems.filter({ hasText: productName }).count()) > 0;
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
