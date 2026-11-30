import { test, expect } from '@playwright/test';

async function runCheckout(page, orderId) {
    // Store Login
    await page.goto('https://testautoapp.myshopify.com/password');

    await page.getByRole('textbox', { name: 'Enter store password' }).fill('la123');
    await page.getByRole('button', { name: 'Enter' }).click();

    // Product Selection
    await page.getByRole('link', { name: 'Shop products' }).click();
    await page.getByRole('link', { name: '-MAN Trousers' }).click();

    // Buy Now
    const buyNowButton = page.locator('shopify-buy-it-now-button').getByRole('button', { name: 'Buy it now' });
    buyNowButton.click();
    await page.goto("https://testautoapp.myshopify.com/products/first-omnitrix?pr_prod_strat=collection_fallback&pr_rec_id=72f3af8fd&pr_rec_pid=11747472179518&pr_ref_pid=12060656501054&pr_seq=uniform");
    await page.waitForTimeout(3000);

    await page.getByRole('textbox', { name: 'Email' }).fill(`ts${orderId}@gmail.com`);
    await page.getByRole('checkbox', { name: 'Email me with news and offers' }).check();

    // Shipping Information
    await page.getByRole('textbox', { name: 'First name (optional)' }).fill('Sachin');
    await page.getByRole('textbox', { name: 'Last name' }).fill(`S${orderId}`);
    await page.getByRole('combobox', { name: 'Address' }).fill('123 Test Street');
    await page.getByRole('textbox', { name: /Apartment/i }).fill('Flat 101');
    await page.getByRole('textbox', { name: 'City' }).fill('Downtown');
    await page.getByRole('textbox', { name: 'PIN code' }).fill('641606');
    await page.getByRole('textbox', { name: 'Phone' }).fill('8903812971');

    // Scroll to Payment Section
    await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight); });

    // Preferences                                  q
    await page.getByRole('checkbox', { name: /Save this information/i }).check();
    await page.getByRole('checkbox', { name: /Accept for the marketing/i }).check();

    // Payment Frames
    const cardFrame = page.locator('iframe[name*="card-fields-number"]').contentFrame();
    const expiryFrame = page.locator('iframe[name*="expiry"]').contentFrame();
    const cvvFrame = page.locator('iframe[name*="verification_value"]').contentFrame();

    await cardFrame.getByRole('textbox').fill('1');
    await expiryFrame.getByRole('textbox').fill('02 / 35');
    await cvvFrame.getByRole('textbox').fill('997');

    // Submit Payment
    async function clickPayNow(page) {
        const payNowButton = page.getByRole('button', { name: /^Pay now$/ });

        await expect(payNowButton).toBeVisible({ timeout: 60000 });
        await expect(payNowButton).toBeEnabled({ timeout: 60000 });

        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                await payNowButton.scrollIntoViewIfNeeded();
                await page.waitForTimeout(1000);

                await payNowButton.click({
                    timeout: 10000
                });

                return;
            } catch (err) {
                console.log(`Pay Now click attempt ${attempt} failed`);

                if (attempt === 3)
                    throw err;

                await page.waitForTimeout(2000);
            }
        }
    }
    await clickPayNow(page);
    console.log(`Order ${orderId} completed`);
}

test('Shopify Checkout Flow - 5 tabs per browser', async ({ browser }) => {
    const runOrders = async () => {
        try {
            // Pass headless: false explicitly so the browser window always shows
            const context = await browser.newContext({
                viewport: { width: 1280, height: 720 },
            });

            const pages = await Promise.all(
                Array.from({ length: 5 }, () => context.newPage())
            );

            await Promise.all(
                pages.map((page, index) => runCheckout(page, index + 1))
            );

            await context.close();
            console.log(`Orders completed at ${new Date().toLocaleString()}`);
        } catch (error) {
            console.error(`Error running orders: ${error.message}`);
        }
    };

    await runOrders();
});