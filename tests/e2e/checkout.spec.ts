import { test, expect } from '../../src/fixtures/testFixtures';
import { Users, CheckoutCustomer } from '../../src/utils/testData';

test.describe('Critical Revenue Journey: Catalogue & Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate('/');
    await loginPage.login(Users.standard.username, Users.standard.password);
  });

  test('P0: End-to-end purchase flow completes order confirmation @smoke @regression', async ({
    inventoryPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductToCartBySlug('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await checkoutPage.completeCheckout(
      CheckoutCustomer.firstName,
      CheckoutCustomer.lastName,
      CheckoutCustomer.postalCode
    );

    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('P2: Price sorting orders catalogue accurately from low to high @regression', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getAllPrices();
    const expectedSorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(expectedSorted);
  });
});
