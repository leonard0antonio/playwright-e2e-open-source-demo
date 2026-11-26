import { test } from '@playwright/test';
import ExamplePage from '../pages/example-page';

test('search functionality', async ({ page }) => {
  const examplePage = new ExamplePage(page);
  await examplePage.search('playwright');
  expect(examplePage.getSearchResultsCount()).toBeGreaterThan(0);
});