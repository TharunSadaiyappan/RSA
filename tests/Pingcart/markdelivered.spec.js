import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://www.google.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();
    await page.getByRole('textbox', { name: 'Email or phone' }).click();
    await page.getByRole('textbox', { name: 'Email or phone' }).fill('devhub@laconfianzatech.com');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('XCSDBWAgaP*m2nK!');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.goto('https://admin.shopify.com/store/testautoapp/');
    await page.getByRole('link', { name: 'google' }).click();
    await page.getByRole('textbox', { name: 'Email or phone' }).fill('devhub@laconfianzatech.com');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('XCSDBWAgaP*m2nK!');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'hide' }).nth(1).click();

    // Order selection — navigate to Orders via stable href match
    // Order selection — navigate to Orders only if not already there
    if (!page.url().includes('/store/testautoapp/orders')) {
        await page.locator('a[href="/store/testautoapp/orders"]').click();
        await page.waitForURL('**/store/testautoapp/orders**', { timeout: 15000 });
    } else {
        console.log('Already on Orders page, skipping navigation click.');
    }

    // Wait for the table rows to render regardless
    await page.waitForSelector('[class*="Polaris-Table-TableRow"]', { timeout: 15000 });

// Dynamically get the latest order number from the top row of the table
const firstOrderText = await page
    .locator('div')
    .filter({ hasText: /^#\d+$/ })
    .first()
    .innerText();

let orderNumber = parseInt(firstOrderText.replace('#', '').trim(), 10);
console.log(`Starting scan from latest order: #${orderNumber}`);

const maxAttempts = 30;
let clickedPaidFulfilled = false;
let paidUnfulfilledOrderNumber = null;

for (let i = 0; i < maxAttempts; i++) {
    const orderLocator = page
        .locator('div')
        .filter({ hasText: new RegExp(`^#${orderNumber}$`) })
        .nth(1);

    const isVisible = await orderLocator.isVisible().catch(() => false);

    if (!isVisible) {
        console.log(`Order #${orderNumber} not found on page, stopping.`);
        break;
    }

    const row = orderLocator.locator('xpath=ancestor::*[contains(@class, "Polaris-Table-TableRow")][1]');
    const badges = row.locator('s-internal-badge');
    const badgeCount = await badges.count();

    const paymentStatus = (await badges.nth(0).innerText().catch(() => '')).trim();
    const fulfillmentStatus = badgeCount > 1
        ? (await badges.nth(1).innerText().catch(() => '')).trim()
        : '';
    const deliveryStatus = badgeCount > 2
        ? (await badges.nth(2).innerText().catch(() => '')).trim()
        : '';

    console.log(`Order #${orderNumber}: Payment = "${paymentStatus}", Fulfillment = "${fulfillmentStatus}", Delivery = "${deliveryStatus}"`);

    // Skip entirely if already Delivered — move to next order regardless of other statuses
    if (deliveryStatus === 'Delivered') {
        console.log(`Order #${orderNumber} is already Delivered, skipping.`);
        orderNumber--;
        continue;
    }

    if (paymentStatus === 'Paid' && fulfillmentStatus === 'Fulfilled') {
        await orderLocator.click();
        clickedPaidFulfilled = true;
        break;
    }

    if (paymentStatus === 'Paid' && fulfillmentStatus === 'Unfulfilled' && paidUnfulfilledOrderNumber === null) {
        paidUnfulfilledOrderNumber = orderNumber;
    }

    orderNumber--;
}

if (clickedPaidFulfilled) {
    // ----- Block A: Paid + Fulfilled order found — just mark as fulfilled -----
    await page.getByRole('button', { name: 'Mark as delivered' }).click();

} else if (paidUnfulfilledOrderNumber !== null) {
    // ----- Block B: fall back to the first Paid + Unfulfilled order -----
    console.log(`No Paid+Fulfilled order found. Falling back to Paid+Unfulfilled order #${paidUnfulfilledOrderNumber}.`);

    const fallbackOrderLocator = page
        .locator('div')
        .filter({ hasText: new RegExp(`^#${paidUnfulfilledOrderNumber}$`) })
        .nth(1);

    await fallbackOrderLocator.click();
     await page.getByRole('button', { name: 'Mark as fulfilled' }).click();
    await page.getByRole('textbox', { name: 'Tracking number' }).click();
    await page.getByRole('textbox', { name: 'Tracking number' }).fill('211');
    await page.getByRole('combobox', { name: 'Shipping carrier' }).click();
    await page.getByText('Amazon', { exact: true }).click();
    await page.getByRole('checkbox', { name: 'Send a notification to the' }).check();
    await page.getByRole('button', { name: 'Mark as fulfilled' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Mark as delivered' }).click();

} else {
    throw new Error('No Paid + Unfulfilled order found in the scanned range.');
}

});
