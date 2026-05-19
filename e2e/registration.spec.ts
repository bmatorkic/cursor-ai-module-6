import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function expectNoAxeViolationsInMain(page: Page) {
  const results = await new AxeBuilder({ page }).include('main').analyze()
  expect(
    results.violations,
    `Axe violations: ${JSON.stringify(
      results.violations.map((v) => ({ id: v.id, description: v.description, nodes: v.nodes.length })),
      null,
      2,
    )}`,
  ).toEqual([])
}

async function completeStep1(page: Page, name = 'Test User', email = 'test@example.com') {
  await page.getByRole('textbox', { name: 'Full name' }).fill(name)
  await page.getByRole('textbox', { name: 'Email' }).fill(email)
  await page.getByRole('button', { name: 'Continue' }).click()
}

async function completeStep2(page: Page, password = 'password12') {
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password)
  await page.getByRole('textbox', { name: 'Confirm password' }).fill(password)
  await page.getByRole('button', { name: 'Continue' }).click()
}

test.beforeEach(async ({ page }) => {
  await page.goto('/exercise-6')
})

test.describe('Field validation', () => {
  test('required: empty step 1 shows full name required', async ({ page }) => {
    const errors = page.getByTestId('form-errors')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Full name is required.')
  })

  test('required: valid name but empty email shows email required', async ({ page }) => {
    const errors = page.getByTestId('form-errors')
    await page.getByRole('textbox', { name: 'Full name' }).fill('Valid Name')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Email is required.')
  })

  test('length: short full name', async ({ page }) => {
    const errors = page.getByTestId('form-errors')
    await page.getByRole('textbox', { name: 'Full name' }).fill('A')
    await page.getByRole('textbox', { name: 'Email' }).fill('a@b.co')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Full name must be at least 2 characters.')
  })

  test('format: invalid email', async ({ page }) => {
    const errors = page.getByTestId('form-errors')
    await page.getByRole('textbox', { name: 'Full name' }).fill('Valid Name')
    await page.getByRole('textbox', { name: 'Email' }).fill('not-an-email')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Enter a valid email address.')
  })

  test('required, length, and match on passwords', async ({ page }) => {
    await completeStep1(page)
    const errors = page.getByTestId('form-errors')

    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Password is required.')

    await page.getByRole('textbox', { name: 'Password', exact: true }).fill('short')
    await page.getByRole('textbox', { name: 'Confirm password' }).fill('short')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Password must be at least 8 characters.')

    await page.getByRole('textbox', { name: 'Password', exact: true }).fill('longenough')
    await page.getByRole('textbox', { name: 'Confirm password' }).fill('otherone')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Passwords do not match.')
  })

  test('required: terms on final step', async ({ page }) => {
    await completeStep1(page)
    await completeStep2(page)
    const errors = page.getByTestId('form-errors')
    await page.getByRole('button', { name: 'Create account' }).click()
    await expect(errors).toContainText('You must accept the terms to continue.')
  })
})

test.describe('Step navigation', () => {
  test('next: Continue advances when step is valid', async ({ page }) => {
    await completeStep1(page)
    await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeVisible()
    await completeStep2(page)
    await expect(page.getByRole('checkbox', { name: /accept the terms/i })).toBeVisible()
  })

  test('previous: Back from step 2 restores step 1 values', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Full name' }).fill('Ada')
    await page.getByRole('textbox', { name: 'Email' }).fill('ada@example.com')
    await page.getByRole('button', { name: 'Continue' }).click()
    await page.getByRole('button', { name: 'Back' }).click()
    await expect(page.getByRole('textbox', { name: 'Full name' })).toHaveValue('Ada')
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('ada@example.com')
  })

  test('previous: Back from step 3 restores step 2 password values', async ({ page }) => {
    await completeStep1(page)
    await page.getByRole('textbox', { name: 'Password', exact: true }).fill('abcdefgh')
    await page.getByRole('textbox', { name: 'Confirm password' }).fill('abcdefgh')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(page.getByRole('checkbox', { name: /accept the terms/i })).toBeVisible()

    await page.getByRole('button', { name: 'Back' }).click()
    await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('abcdefgh')
    await expect(page.getByRole('textbox', { name: 'Confirm password' })).toHaveValue('abcdefgh')
  })

  test('progress list exposes current step with aria-current', async ({ page }) => {
    const progress = page.getByRole('list', { name: 'Registration progress' })
    await expect(progress.getByRole('listitem').nth(0)).toHaveAttribute('aria-current', 'step')
    await completeStep1(page)
    await expect(progress.getByRole('listitem').nth(1)).toHaveAttribute('aria-current', 'step')
    await completeStep2(page)
    await expect(progress.getByRole('listitem').nth(2)).toHaveAttribute('aria-current', 'step')
  })
})

test.describe('Form submission', () => {
  test('success after valid data', async ({ page }) => {
    await completeStep1(page, 'Jamie Doe', 'jamie@example.com')
    await completeStep2(page, 'securepass1')
    await page.getByRole('checkbox', { name: /accept the terms/i }).check()
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.getByTestId('registration-success')).toBeVisible()
    await expect(page.getByRole('status')).toContainText('You are registered')
    await expect(page.getByRole('status')).toContainText('jamie@example.com')
  })

  test('error path then recovery to success', async ({ page }) => {
    await completeStep1(page, 'Fail Case', 'fail@example.com')
    await completeStep2(page)
    await page.getByRole('checkbox', { name: /accept the terms/i }).check()
    await page.getByRole('button', { name: 'Create account' }).click()

    const errors = page.getByTestId('form-errors')
    await expect(errors).toContainText('Registration could not be completed')

    await page.getByRole('button', { name: 'Back' }).click()
    await page.getByRole('button', { name: 'Back' }).click()
    await page.getByRole('textbox', { name: 'Email' }).fill('ok@example.com')
    await page.getByRole('button', { name: 'Continue' }).click()
    await page.getByRole('button', { name: 'Continue' }).click()
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.getByTestId('registration-success')).toBeVisible()
  })
})

test.describe('Accessibility', () => {
  test('labels: inputs are reachable by label text', async ({ page }) => {
    await expect(page.getByLabel('Full name')).toBeVisible()
    await expect(page.getByLabel('Email')).toBeVisible()
    await completeStep1(page)
    await expect(page.getByLabel('Password', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Confirm password')).toBeVisible()
    await completeStep2(page)
    await expect(page.getByLabel(/accept the terms and privacy policy/i)).toBeVisible()
  })

  test('labels: accessible names match visible labels', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Full name' })).toHaveAccessibleName('Full name')
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveAccessibleName('Email')
    await completeStep1(page)
    await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveAccessibleName('Password')
    await expect(page.getByRole('textbox', { name: 'Confirm password' })).toHaveAccessibleName('Confirm password')
  })

  test('ARIA: error region is an assertive live announcement', async ({ page }) => {
    const errors = page.getByTestId('form-errors')
    await expect(errors).toHaveAttribute('role', 'alert')
    await expect(errors).toHaveAttribute('aria-live', 'assertive')
    await expect(errors).toHaveAttribute('aria-atomic', 'true')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(errors).toContainText('Full name is required.')
  })

  test('ARIA: form references error summary when a message is shown', async ({ page }) => {
    const form = page.locator('form').first()
    const errors = page.getByTestId('form-errors')
    await expect(form).not.toHaveAttribute('aria-describedby')

    await page.getByRole('button', { name: 'Continue' }).click()
    const errorId = await errors.getAttribute('id')
    expect(errorId).toBeTruthy()
    await expect(form).toHaveAttribute('aria-describedby', errorId!)
  })

  test('ARIA: required fields and invalid state after validation', async ({ page }) => {
    const nameInput = page.getByRole('textbox', { name: 'Full name' })
    await expect(nameInput).toHaveAttribute('aria-required', 'true')
    await page.getByRole('textbox', { name: 'Full name' }).fill('X')
    await page.getByRole('textbox', { name: 'Email' }).fill('bad')
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(nameInput).toHaveAttribute('aria-invalid', 'true')
  })

  test('ARIA: success state is polite status', async ({ page }) => {
    await completeStep1(page, 'Pat', 'pat@example.com')
    await completeStep2(page)
    await page.getByRole('checkbox', { name: /accept the terms/i }).check()
    await page.getByRole('button', { name: 'Create account' }).click()

    const success = page.getByTestId('registration-success')
    await expect(success).toHaveAttribute('role', 'status')
    await expect(success).toHaveAttribute('aria-live', 'polite')
    await expect(success).toHaveAttribute('aria-labelledby')
  })

  test('axe: no violations in main on step 1', async ({ page }) => {
    await expectNoAxeViolationsInMain(page)
  })
})
