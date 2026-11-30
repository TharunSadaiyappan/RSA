import { test, expect } from '@playwright/test';

test('Unox login with valid credentials', async  function({page}) 
  {
  // Open the login page
  await page.goto('http://dev.unocx.in/login', { waitUntil: 'networkidle' });

  // Enter email and password 
  await page.locator('#si-email').fill('tharun@laconfianzatech.com');
  await page.locator('#si-pw').fill('Roopan@Prime1');

  // Click Sign in
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  // Verify the dashboard opens
  await expect(page).toHaveURL('http://dev.unocx.in/', { timeout: 15000 });
  await expect(page.getByRole('heading', { name: '', level: 1 })).toBeVisible();
  await page.pause(8000); // Pause for 8 seconds to observe the result

});
