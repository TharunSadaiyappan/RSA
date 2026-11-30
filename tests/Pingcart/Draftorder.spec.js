import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await page.goto('https://admin.shopify.com/store/testautoapp/');
    await page.getByRole('link', { name: 'google' }).click();
    await page.getByRole('textbox', { name: 'Email or phone' }).fill('devhub@laconfianzatech.com');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('XCSDBWAgaP*m2nK!');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'hide' }).nth(1).click();
    await page.getByRole('link', { name: 'Pingcart' }).click();
    await page.getByRole('link', { name: 'Draft orders' }).click();
    await page.locator('iframe[name="app-iframe"]').contentFrame().getByRole('checkbox', { name: 'Select all' }).check();
    await page.locator('iframe[name="app-iframe"]').contentFrame().getByRole('button', { name: 'Send WhatsApp Message' }).click();
    await page.locator('iframe[name="app-iframe"]').contentFrame().getByRole('button', { name: 'Send to Selected (9)' }).click();
    await console.log("Draft order message sent successfully");
});
