import { Page, expect } from '@playwright/test';

export default class ExamplePage {
  constructor(private page: Page) {}

  get title() {
    return this.page.locator('h1');
  }

  get searchInput() {
    return this.page.locator('input[placeholder="Search"]');
  }

  get searchButton() {
    return this.page.locator('button[type="submit"]');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await expect(this.page).toHaveURL(/.*search.*/);
  }

  async getSearchResultsCount() {
    return await this.page.locator('.search-result').count();
  }
}