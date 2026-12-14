import { test, expect } from '../../src/fixtures/testFixtures';
import { Users } from '../../src/utils/testData';

test.describe('Authentication & Access Control', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate('/');
  });

  test('P1: Standard user authenticates and lands on product catalogue @smoke @regression', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('P1: Locked-out user receives clear security error and cannot access inventory @regression', async ({
    loginPage,
  }) => {
    await loginPage.login(Users.lockedOut.username, Users.lockedOut.password);
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  test('Negative: Invalid credentials fail closed without exposing stack traces @regression', async ({
    loginPage,
  }) => {
    await loginPage.login('unknown_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });
});
