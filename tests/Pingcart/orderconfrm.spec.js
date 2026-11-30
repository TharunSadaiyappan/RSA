import { test, expect } from '@playwright/test';

test('Shopify Checkout Flow', async ({ page }) => {

    // Store Login 
    await page.goto('https://testautoapp.myshopify.com/password');
    await page.waitForLoadState('networkidle');
    await page .getByRole('textbox', { name: 'Enter store password' }) .fill('la123');
    await page.getByRole('button', { name: 'Enter' }).click();

    // Product Selection 
    await page.getByRole('link', { name: 'Shop products' }).click();
    await page.getByRole('link', { name: '-MAN Trousers' }).click();

    // // Buy Now 
    // const buyNowButton = page.locator('shopify-buy-it-now-button').getByRole('button', { name: 'Buy it now' });
    // buyNowButton.click();
    // await page.goto("https://testautoapp.myshopify.com/products/first-omnitrix?pr_prod_strat=collection_fallback&pr_rec_id=72f3af8fd&pr_rec_pid=11747472179518&pr_ref_pid=12060656501054&pr_seq=uniform");


    // Contact Information 
    await page.getByRole('textbox', { name: 'Email' }).fill('ts@gmail.com');

    await page
        .getByRole('checkbox', { name: 'Email me with news and offers' })
        .check();

    // Shipping Information 
    await page
        .getByRole('textbox', { name: 'First name (optional)' })
        .fill('T');

    await page
        .getByRole('textbox', { name: 'Last name' })
        .fill('S');

    await page
        .getByRole('combobox', { name: 'Address' })
        .fill('123 Test Street');

    await page
        .getByRole('textbox', { name: /Apartment/i })
        .fill('Flat 101');

    await page
        .getByRole('textbox', { name: 'City' })
        .fill('Downtown');

    await page
        .getByRole('textbox', { name: 'PIN code' })
        .fill('641606');

    await page
        .getByRole('textbox', { name: 'Phone' })
        .fill('8242852999');

    // Scroll to Payment Section 
    await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
    });

    // Preferences 
    await page
        .getByRole('checkbox', { name: /Save this information/i })
        .check();

    await page
        .getByRole('checkbox', { name: /Accept for the marketing/i })
        .check();

    // Payment Frames 
    const cardFrame = page
        .locator('iframe[name*="card-fields-number"]')
        .contentFrame();

    const expiryFrame = page
        .locator('iframe[name*="expiry"]')
        .contentFrame();

    const cvvFrame = page
        .locator('iframe[name*="verification_value"]')
        .contentFrame();

    // Card Details 
    await cardFrame.getByRole('textbox').fill('1');
    await expiryFrame.getByRole('textbox').fill('02 / 35');
    await cvvFrame.getByRole('textbox').fill('997');

    // Submit Payment 
    const payNowButton = page.getByRole('button', { name: 'Pay now' });

    await expect(payNowButton).toBeVisible();
    await payNowButton.click();

    await page.pause();
});

