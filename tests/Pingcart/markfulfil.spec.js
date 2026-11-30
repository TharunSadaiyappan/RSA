import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await page.goto('https://admin.shopify.com/store/testautoapp/');
    await page.getByRole('link', { name: 'google' }).click();
    await page.getByRole('textbox', { name: 'Email or phone' }).fill('devhub@laconfianzatech.com');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('XCSDBWAgaP*m2nK!');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'hide' }).nth(1).click();

    // Navigate to Orders once
    if (!page.url().includes('/store/testautoapp/orders')) {
        await page.locator('a[href="/store/testautoapp/orders"]').click();
        await page.waitForURL('**/store/testautoapp/orders**', { timeout: 15000 });
    }

    // Wait for the orders table to render
    await page.waitForSelector('[class*="Polaris-Table-TableRow"]', { timeout: 15000 });

    // Dynamically get the latest order number
    const allOrderTexts = await page
        .locator('div')
        .filter({ hasText: /^#\d+$/ })
        .allInnerTexts();

    const orderNumbers = allOrderTexts.map(t =>
        parseInt(t.replace('#', '').trim(), 10)
    );

    let orderNumber = Math.max(...orderNumbers);
    console.log(`Starting scan from latest order: #${orderNumber}`);

    const maxAttempts = 30;
    let clicked = false;

    for (let i = 0; i < maxAttempts; i++) {
        const orderLocator = page
            .locator('div')
            .filter({ hasText: new RegExp(`^#${orderNumber}$`) })
            .nth(1);

        const isVisible = await orderLocator.isVisible().catch(() => false);

        if (!isVisible) {
            console.log(`Order #${orderNumber} not found on page, skipping to next.`);
            orderNumber--;
            continue;
        }

        const row = orderLocator.locator('xpath=ancestor::*[contains(@class, "Polaris-Table-TableRow")][1]');
        const badges = row.locator('s-internal-badge');
        const badgeCount = await badges.count();

        const paymentStatus = (await badges.nth(0).innerText().catch(() => '')).trim();
        const fulfillmentStatus = badgeCount > 1
            ? (await badges.nth(1).innerText().catch(() => '')).trim()
            : '';

        console.log(`Order #${orderNumber}: Payment = "${paymentStatus}", Fulfillment = "${fulfillmentStatus}"`);

        if (paymentStatus === 'Refunded' || fulfillmentStatus !== 'Unfulfilled') {
            orderNumber--;
            continue;
        }

        await orderLocator.click();
        clicked = true;
        break;
    }

    if (!clicked) {
        throw new Error('No Paid + Unfulfilled order found in the scanned range.');
    }

    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Mark as fulfilled' }).click();
    await page.getByRole('textbox', { name: 'Tracking number' }).click();
    await page.getByRole('textbox', { name: 'Tracking number' }).fill('211');
    await page.getByRole('combobox', { name: 'Shipping carrier' }).click();
    await page.getByText('Amazon', { exact: true }).click();
    await page.getByRole('checkbox', { name: 'Send a notification to the' }).check();
    await page.getByRole('button', { name: 'Mark as fulfilled' }).click();
});