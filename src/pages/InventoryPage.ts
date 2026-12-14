import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.getByTestId('title');
    this.cartBadge = this.getByTestId('shopping-cart-badge');
    this.cartLink = this.getByTestId('shopping-cart-link');
    this.sortDropdown = this.getByTestId('product-sort-container');
    this.itemPrices = this.getByTestId('inventory-item-price');
  }

  async addProductToCartBySlug(productSlug: string): Promise<void> {
    await this.getByTestId(`add-to-cart-${productSlug}`).click();
  }

  async sortBy(optionValue: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(optionValue);
  }

  async getAllPrices(): Promise<number[]> {
    const rawPrices = await this.itemPrices.allTextContents();
    return rawPrices.map((price) => parseFloat(price.replace('$', '')));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
