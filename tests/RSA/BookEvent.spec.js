// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ browser }) => {
  // const context = await browser.newContext();
  // const page = await context.newPage();
  // await page.goto('https://admin.shopify.com/store/testautoapp/');

  const newcontext = await browser.newContext();
  const newPage = await newcontext.newPage();
  newPage.goto('https://eventhub.rahulshettyacademy.com/');
  await expect(newPage).toHaveTitle("EventHub — Discover & Book Events");
  console.log(await newPage.title());
  await newPage.locator("#email").fill("tharunsadaiyappan@gmail.com");
  await newPage.locator("#password").fill("Roopan@loyalty1");
  await newPage.locator("#login-btn").click();
  //console.log(await newPage.locator("#book-now-btn").nth(0).textContent());
  await newPage.locator("#book-now-btn").nth(1).click();
  for (let i = 0; i < 1; i++) {
    await newPage.getByRole('button', { name: '+' }).click();
  }
  await newPage.locator("#customerName").fill("sadaiyappan");
  await newPage.locator("#customer-email").fill("sadaiyappan3337@gmail.com");
  await newPage.locator("#phone").fill("9876543210");
  await newPage.locator("#confirm-booking").click();
  await newPage.locator("text=View My Bookings").click();
  await newPage.pause();

});





