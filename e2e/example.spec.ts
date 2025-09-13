
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Elite Software Development Agency/);
});

test('get started link', async ({ page }) => {
  await page.goto('/');

  // Find the "Start Your Project Today" button and click it.
  // Since there might be multiple buttons with similar text, we'll be more specific.
  const getStartedButton = page.getByRole('link', { name: /Start Your Project/ });
  
  // Expect the button to be visible.
  await expect(getStartedButton).toBeVisible();
});

test('should navigate to the about page', async ({ page }) => {
  await page.goto('/');
  await page.click('nav >> text=About Us');
  await expect(page).toHaveURL('/about');
  await expect(page.getByRole('heading', { name: 'Building Future-Ready Software' })).toBeVisible();
});

test('should navigate to the services page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Services' }).click();
    await page.getByRole('link', { name: 'Web Application Development' }).click();
    await expect(page).toHaveURL('/services/web-application-development');
    await expect(page.getByRole('heading', { name: 'Web Application Development' })).toBeVisible();
});

test('should navigate to the contact page', async ({ page }) => {
  await page.goto('/');
  await page.click('nav >> text=Contact Us');
  await expect(page).toHaveURL('/contact');
  await expect(page.getByRole('heading', { name: 'Get in Touch' })).toBeVisible();
});
