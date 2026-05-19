import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/exercise-5')
  await expect(page.getByTestId('search-input')).toBeVisible()
})

test.describe('Search', () => {
  test('search with valid query returns matching products', async ({ page }) => {
    await page.getByTestId('search-input').fill('lamp')
    await expect(page.getByTestId('result-count')).toContainText('1 result')
    await expect(page.getByTestId('product-card')).toHaveCount(1)
    await expect(page.getByTestId('product-card').locator('h2')).toHaveText('Desk Lamp')
  })

  test('search with no results shows empty state', async ({ page }) => {
    await page.getByTestId('search-input').fill('zzzznonexistentproduct')
    await expect(page.getByTestId('empty-results')).toBeVisible()
    await expect(page.getByTestId('result-count')).toContainText('0 results')
    await expect(page.getByTestId('product-list')).toHaveCount(0)
    await expect(page.getByTestId('pagination-next')).toHaveCount(0)
  })
})

test.describe('Filters', () => {
  test('apply single filter (category) narrows results', async ({ page }) => {
    await page.getByTestId('category-filter').selectOption('Office')
    await expect(page.getByTestId('result-count')).not.toContainText('30 results')
    const cards = page.getByTestId('product-card')
    const n = await cards.count()
    expect(n).toBeGreaterThan(0)
    for (let i = 0; i < n; i++) {
      await expect(cards.nth(i).locator('.muted')).toHaveText('Office')
    }
  })

  test('apply multiple filters (search, category, price) narrows results', async ({ page }) => {
    await page.getByTestId('category-filter').selectOption('Home')
    await page.getByTestId('search-input').fill('mug')
    await page.getByTestId('price-min').fill('5')
    await page.getByTestId('price-max').fill('15')
    await expect(page.getByTestId('result-count')).toContainText('1 result')
    await expect(page.getByTestId('product-card')).toHaveCount(1)
    await expect(page.getByTestId('product-card').locator('h2')).toHaveText('Coffee Mug')
    await expect(page.getByTestId('product-price')).toHaveText('$9.99')
  })

  test('clear all filters restores defaults and full catalog', async ({ page }) => {
    await page.getByTestId('category-filter').selectOption('Electronics')
    await page.getByTestId('price-min').fill('10')
    await page.getByTestId('price-max').fill('150')
    await page.getByTestId('search-input').fill('e')
    await page.getByTestId('sort-select').selectOption('name-asc')
    await page.getByTestId('pagination-next').click()
    await expect(page.getByTestId('pagination-status')).toContainText('Page 2 of')

    await page.getByTestId('clear-filters').click()

    await expect(page.getByTestId('search-input')).toHaveValue('')
    await expect(page.getByTestId('category-filter')).toHaveValue('All')
    await expect(page.getByTestId('price-min')).toHaveValue('')
    await expect(page.getByTestId('price-max')).toHaveValue('')
    await expect(page.getByTestId('sort-select')).toHaveValue('relevance')
    await expect(page.getByTestId('result-count')).toContainText('30 results')
    await expect(page.getByTestId('pagination-status')).toContainText('Page 1 of')
    await expect(page.getByTestId('product-card').first().locator('h2')).toHaveText('Wireless Mouse')
  })
})

test.describe('Pagination', () => {
  test('pagination navigation moves between pages', async ({ page }) => {
    await expect(page.getByTestId('pagination-next')).toBeEnabled()
    const firstPageName = await page.getByTestId('product-card').first().locator('h2').textContent()
    await page.getByTestId('pagination-next').click()
    await expect(page.getByTestId('pagination-status')).toContainText('Page 2 of')
    const secondPageName = await page.getByTestId('product-card').first().locator('h2').textContent()
    expect(secondPageName).not.toEqual(firstPageName)
    await page.getByTestId('pagination-prev').click()
    await expect(page.getByTestId('pagination-status')).toContainText('Page 1 of')
  })
})

test.describe('Sort', () => {
  test('sort by price low to high orders by ascending price', async ({ page }) => {
    await page.getByTestId('sort-select').selectOption('price-asc')
    await expect(page.getByTestId('product-card').first().locator('h2')).toHaveText('Stapler')
    await expect(page.getByTestId('product-price').first()).toHaveText('$7.50')
  })

  test('sort by price high to low orders by descending price', async ({ page }) => {
    await page.getByTestId('sort-select').selectOption('price-desc')
    await expect(page.getByTestId('product-card').first().locator('h2')).toHaveText('Standing Desk')
    await expect(page.getByTestId('product-price').first()).toHaveText('$399.00')
  })

  test('sort by name A–Z orders alphabetically', async ({ page }) => {
    await page.getByTestId('sort-select').selectOption('name-asc')
    await expect(page.getByTestId('product-card').first().locator('h2')).toHaveText('Air Purifier')
  })

  test('sort by relevance ranks closer query matches first', async ({ page }) => {
    await page.getByTestId('search-input').fill('desk')
    await expect(page.getByTestId('sort-select')).toHaveValue('relevance')
    await expect(page.getByTestId('product-card').first().locator('h2')).toHaveText('Desk Lamp')
  })
})

test.describe('Error handling', () => {
  test('shows error state when load fails', async ({ page }) => {
    await page.goto('/exercise-5?simulateError=1')
    await expect(page.getByTestId('loading-state')).toBeHidden({ timeout: 10_000 })
    await expect(page.getByTestId('error-state')).toBeVisible()
    await expect(page.getByTestId('error-message')).toContainText('Failed to load')
    await expect(page.getByTestId('retry-button')).toBeVisible()
  })
})
