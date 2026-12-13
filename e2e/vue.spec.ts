import { test, expect } from '@playwright/test'

// See here how to get started:
// https://playwright.dev/docs/intro
test('visits the app root url', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('Pizza Lab')
})

test('order pizza', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Order Pizza!' }).click()

  const progress = page.getByRole('progressbar', { name: 'Progress of order' })
  await expect(progress).toBeVisible()

  await test.step('Step Size', async () => {
    await expect(page).toHaveURL('/wizard/size')
    await expect(page.getByRole('heading', { name: 'Step Size'})).toBeVisible()
    await expect(progress).toHaveAttribute('aria-valuenow', '20')

    const btnNext = page.getByRole('button', { name: 'Next' });
    await expect(btnNext).toBeDisabled();

    const item = page.getByRole('listitem').filter({
      has: page.getByText('Small', { exact: true }),
    })

    await item.getByRole('button', { name: 'Choice', exact: true }).click()

    await expect(btnNext).toBeEnabled();
    await btnNext.click()
  });

  await test.step('Step Toppings', async () => {
    await expect(page).toHaveURL('/wizard/toppings')
    await expect(page.getByRole('heading', { name: 'Step Toppings'})).toBeVisible()
    await expect(progress).toHaveAttribute('aria-valuenow', '40')

    const btnNext = page.getByRole('button', { name: 'Next' });
    await expect(btnNext).toBeDisabled();

    const item = page.getByRole('listitem').filter({
      has: page.getByText('Pepperoni', { exact: true }),
    })

    await item.getByRole('button', { name: 'Add', exact: true }).click()

    await expect(btnNext).toBeEnabled();
    await btnNext.click()
  });


  await test.step('Step Delivery', async () => {
    await expect(page).toHaveURL('/wizard/delivery')
    await expect(page.getByRole('heading', { name: 'Step Delivery'})).toBeVisible()
    await expect(progress).toHaveAttribute('aria-valuenow', '60')

    const btnNext = page.getByRole('button', { name: 'Next' });
    await expect(btnNext).toBeDisabled();

    await page.getByLabel('First Name').fill('John');
    await expect(btnNext).toBeDisabled();
    await page.getByLabel('Phone').fill('+9(950)045-25-47');

    await expect(btnNext).toBeEnabled();
    await btnNext.click()
  });

  await test.step('Step Gift', async () => {
    await expect(page).toHaveURL('/wizard/gift')
    await expect(page.getByRole('heading', { name: 'Step Gift'})).toBeVisible()
    await expect(progress).toHaveAttribute('aria-valuenow', '80')

    const btnNext = page.getByRole('button', { name: /Next|Skip/ });
    await expect(btnNext).toBeEnabled();

    const item = page.getByRole('listitem').filter({
      has: page.getByText('Beer', { exact: true }),
    })

    await item.getByRole('button', { name: 'Choice', exact: true }).click()

    await expect(btnNext).toHaveText('Next');
    await btnNext.click()
  });

  await test.step('Step Confirm', async () => {
    await expect(page).toHaveURL('/wizard/confirm')
    await expect(page.getByRole('heading', { name: 'Step Confirm'})).toBeVisible()
    await expect(progress).toHaveAttribute('aria-valuenow', '100')

    const btnConfirm = page.getByRole('button', { name: 'Confirm' });
    await expect(btnConfirm).toBeEnabled();

    const btnBack = page.getByRole('button', { name: 'Back' });
    await expect(btnBack).toBeEnabled();

    await btnConfirm.click()

    await expect(btnConfirm).toBeDisabled();
    await expect(btnBack).toBeDisabled();

    await expect(page.getByText('Order sending...')).toBeVisible();
    
    await expect(
      page.getByText('Order complete!', { exact: true })
    ).toBeVisible({ timeout: 15_000 })

    const btnNewOrder = page.getByRole('button', { name: 'New Order' });
    await expect(btnNewOrder).toBeEnabled();
    await expect(btnConfirm).toBeDisabled();
    await expect(btnBack).toBeDisabled();

  });



  /*await expect(
    page.getByRole('heading', { name: 'Step Size', exact: true })
  ).toBeVisible()*/
})

