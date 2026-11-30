import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await page.goto('https://admin.shopify.com/store/testautoapp/');
    await page.getByRole('link', { name: 'google' }).click();
    await page.getByRole('textbox', { name: 'Email or phone' }).fill('devhub@laconfianzatech.com');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('XCSDBWAgaP*m2nK!');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'hide' }).nth(1).click();

    // Navigate to Orders — only once, idempotent check
    if (!page.url().includes('/store/testautoapp/orders')) {
        await page.locator('a[href="/store/testautoapp/orders"]').click();
        await page.waitForURL('**/store/testautoapp/orders**', { timeout: 15000 });
    }

    // Wait for the table rows to render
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

    const skipDeliveryStatuses = ['Delivered', 'Tracking added'];
    const maxAttempts = 20;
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
            continue; // skip gaps, don't stop
        }

        // Scope badge checks to the specific row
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

        // Skip refunded orders
        if (paymentStatus === 'Refunded') {
            console.log(`Order #${orderNumber} is Refunded, skipping.`);
            orderNumber--;
            continue;
        }

        // Skip orders with unwanted delivery statuses
        if (skipDeliveryStatuses.includes(deliveryStatus)) {
            console.log(`Order #${orderNumber} has delivery status "${deliveryStatus}", skipping.`);
            orderNumber--;
            continue;
        }

        // Found a valid order — click it
        await orderLocator.click();
        clicked = true;
        break;
    }

    if (!clicked) {
        throw new Error(
            `No order found that is neither "Refunded" nor has delivery status in [${skipDeliveryStatuses.join(', ')}] in the scanned range.`
        );
    }

    // Wait for order details page to load
    await page.getByRole('button', { name: 'More actions' }).nth(1).click();
    await page.getByRole('menuitem', { name: 'Cancel order' }).click();
    await page.getByRole('button', { name: 'Cancel order' }).click();
});