# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Pingcart\orderconfrm.spec.js >> Shopify Checkout Flow
- Location: tests\Pingcart\orderconfrm.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Email' })

```

# Page snapshot

```yaml
- generic [active] [ref=f7e1]:
  - link "Skip to content" [ref=f7e2] [cursor=pointer]:
    - /url: "#MainContent"
  - banner [ref=f7e5]:
    - navigation [ref=f7e6]:
      - list [ref=f7e7]:
        - listitem [ref=f7e8]:
          - link "Home" [ref=f7e9] [cursor=pointer]:
            - /url: /
        - listitem [ref=f7e11]:
          - link "Catalog" [ref=f7e12] [cursor=pointer]:
            - /url: /collections/all
        - listitem [ref=f7e14]:
          - link "Contact" [ref=f7e15] [cursor=pointer]:
            - /url: /pages/contact
    - link "testautoapp" [ref=f7e17] [cursor=pointer]:
      - /url: /
    - generic [ref=f7e18]:
      - group [ref=f7e20]:
        - button "Search" [ref=f7e21] [cursor=pointer]
      - button "Cart" [ref=f7e25] [cursor=pointer]
  - main [ref=f7e29]:
    - generic [ref=f7e32]:
      - region "Gallery Viewer" [ref=f7e34]:
        - generic [ref=f7e35]:
          - link "Skip to product information" [ref=f7e36] [cursor=pointer]:
            - /url: "#ProductInfo-template--22813603856702__main"
          - list [ref=f7e37]:
            - listitem [ref=f7e38]
      - generic [ref=f7e43]:
        - heading "7-MAN Trousers" [level=1] [ref=f7e45]
        - paragraph [ref=f7e46]: Hydrogen Vendor
        - generic [ref=f7e47]:
          - group "Size" [ref=f7e48]:
            - radio "L Variant sold out or unavailable" [checked] [ref=f7e50]
            - generic [ref=f7e51] [cursor=pointer]:
              - text: L
              - generic [ref=f7e52]: Variant sold out or unavailable
            - radio "XL Variant sold out or unavailable" [ref=f7e53]
            - generic [ref=f7e54] [cursor=pointer]:
              - text: XL
              - generic [ref=f7e55]: Variant sold out or unavailable
            - radio "2XL Variant sold out or unavailable" [ref=f7e56]
            - generic [ref=f7e57] [cursor=pointer]:
              - text: 2XL
              - generic [ref=f7e58]: Variant sold out or unavailable
            - radio "M Variant sold out or unavailable" [ref=f7e59]
            - generic [ref=f7e60] [cursor=pointer]:
              - text: M
              - generic [ref=f7e61]: Variant sold out or unavailable
          - group "Color" [ref=f7e62]:
            - radio "Brown Variant sold out or unavailable" [checked] [ref=f7e64]
            - generic [ref=f7e65] [cursor=pointer]:
              - text: Brown
              - generic [ref=f7e66]: Variant sold out or unavailable
        - status [ref=f7e67]:
          - generic [ref=f7e68]:
            - generic [ref=f7e70]:
              - generic [ref=f7e71]: Regular price
              - generic [ref=f7e72]: Rs. 59,000.00
            - generic [ref=f7e73]: Sold out
        - generic [ref=f7e74]:
          - link "Shipping" [ref=f7e75] [cursor=pointer]:
            - /url: /policies/shipping-policy
          - text: calculated at checkout.
        - generic [ref=f7e79]:
          - button "Sold out" [disabled] [ref=f7e80]
          - button "Buy it now" [disabled] [ref=f7e85] [cursor=pointer]
        - paragraph [ref=f7e87]: Trousers for mens
    - generic [ref=f7e90]:
      - heading "Related products" [level=2] [ref=f7e91]
      - list [ref=f7e92]:
        - listitem [ref=f7e93]:
          - generic [ref=f7e95]:
            - generic [ref=f7e96]:
              - img "FIRST OMNITRIX" [ref=f7e99]
              - generic [ref=f7e100]: Sale
            - generic [ref=f7e104]:
              - heading [level=3] [ref=f7e105]:
                - link "FIRST OMNITRIX Sale" [ref=f7e106] [cursor=pointer]:
                  - /url: /products/first-omnitrix?pr_prod_strat=similar&pr_rec_id=eff374a05&pr_rec_pid=11747472179518&pr_ref_pid=12060656501054&pr_seq=uniform
                  - text: FIRST OMNITRIX
              - generic [ref=f7e110]:
                - generic [ref=f7e111]: Regular price
                - generic [ref=f7e112]: Rs. 981,781,100.00
                - generic [ref=f7e114]: Sale price
                - generic [ref=f7e115]: Rs. 981,781,000.00
        - listitem [ref=f7e116]:
          - generic [ref=f7e118]:
            - img "The top and bottom view of a snowboard. The top has view is turquoise and black with graphics of trees. The bottom view is turquoise with the word hydrogen written in cursive." [ref=f7e122]
            - generic [ref=f7e125]:
              - heading [level=3] [ref=f7e126]:
                - link "The Videographer Snowboard" [ref=f7e127] [cursor=pointer]:
                  - /url: /products/the-videographer-snowboard?pr_prod_strat=similar&pr_rec_id=eff374a05&pr_rec_pid=11277506117950&pr_ref_pid=12060656501054&pr_seq=uniform
              - generic [ref=f7e131]:
                - generic [ref=f7e132]: Regular price
                - generic [ref=f7e133]: Rs. 87,000.00
        - listitem [ref=f7e134]:
          - generic [ref=f7e136]:
            - generic [ref=f7e137]:
              - img "Test Inventory Level Prod" [ref=f7e140]
              - generic [ref=f7e141]: Sale
            - generic [ref=f7e145]:
              - heading [level=3] [ref=f7e146]:
                - link "Test Inventory Level Prod Sale" [ref=f7e147] [cursor=pointer]:
                  - /url: /products/test-inventory-level-prod?pr_prod_strat=similar&pr_rec_id=eff374a05&pr_rec_pid=11779855450430&pr_ref_pid=12060656501054&pr_seq=uniform
                  - text: Test Inventory Level Prod
              - generic [ref=f7e151]:
                - generic [ref=f7e152]: Regular price
                - generic [ref=f7e153]: Rs. 14,800.00
                - generic [ref=f7e155]: Sale price
                - generic [ref=f7e156]: From Rs. 9,800.00
        - listitem [ref=f7e157]:
          - generic [ref=f7e159]:
            - heading [level=3] [ref=f7e163]:
              - link "Apple Iphone 16" [ref=f7e164] [cursor=pointer]:
                - /url: /products/apple-iphone-16?pr_prod_strat=similar&pr_rec_id=eff374a05&pr_rec_pid=12214225109310&pr_ref_pid=12060656501054&pr_seq=uniform
            - generic [ref=f7e170]:
              - generic [ref=f7e171]: Regular price
              - generic [ref=f7e172]: From Rs. 6,872,500.00
  - contentinfo [ref=f7e174]:
    - generic [ref=f7e176]:
      - generic [ref=f7e177]:
        - heading "Quick links" [level=2] [ref=f7e178]
        - list [ref=f7e179]:
          - listitem [ref=f7e180]:
            - link "Home" [ref=f7e181] [cursor=pointer]:
              - /url: /
          - listitem [ref=f7e182]:
            - link "Catalog" [ref=f7e183] [cursor=pointer]:
              - /url: /collections/all
          - listitem [ref=f7e184]:
            - link "Contact" [ref=f7e185] [cursor=pointer]:
              - /url: /pages/contact
      - generic [ref=f7e187]:
        - heading "© 2023 / Shopify, Inc." [level=2] [ref=f7e188]
        - paragraph [ref=f7e190]: ©2023/ Shopify, Inc.
      - generic [ref=f7e191]:
        - heading "Resources" [level=2] [ref=f7e192]
        - list [ref=f7e194]:
          - listitem [ref=f7e195]:
            - link "Generated test data docs" [ref=f7e196] [cursor=pointer]:
              - /url: https://shopify.dev/docs/apps/tools/development-stores/generated-data
          - listitem [ref=f7e197]:
            - link "GraphiQL API explorer" [ref=f7e198] [cursor=pointer]:
              - /url: https://shopify.dev/docs/apps/tools/graphiql-admin-api
    - generic [ref=f7e199]:
      - generic [ref=f7e202]:
        - generic [ref=f7e203]: Payment methods
        - list [ref=f7e204]:
          - listitem [ref=f7e205]:
            - img "Visa" [ref=f7e206]
          - listitem [ref=f7e211]:
            - img "Mastercard" [ref=f7e212]
          - listitem [ref=f7e219]:
            - img "American Express" [ref=f7e220]
          - listitem [ref=f7e225]:
            - img "PayPal" [ref=f7e226]
          - listitem [ref=f7e232]:
            - img "Diners Club" [ref=f7e233]
          - listitem [ref=f7e237]:
            - img "Discover" [ref=f7e238]
      - generic [ref=f7e248]:
        - generic [ref=f7e249]:
          - text: © 2026,
          - link "testautoapp" [ref=f7e250] [cursor=pointer]:
            - /url: /
        - link "Powered by Shopify" [ref=f7e252] [cursor=pointer]:
          - /url: https://www.shopify.com?utm_campaign=poweredby&utm_medium=shopify&utm_source=onlinestore
        - list [ref=f7e253]:
          - listitem [ref=f7e254]:
            - text: ·
            - link "Privacy policy" [ref=f7e256] [cursor=pointer]:
              - /url: /policies/privacy-policy
          - listitem [ref=f7e257]:
            - text: ·
            - link "Terms of service" [ref=f7e259] [cursor=pointer]:
              - /url: /policies/terms-of-service
          - listitem [ref=f7e260]:
            - text: ·
            - link "Shipping policy" [ref=f7e262] [cursor=pointer]:
              - /url: /policies/shipping-policy
          - listitem [ref=f7e263]:
            - text: ·
            - link "Contact information" [ref=f7e265] [cursor=pointer]:
              - /url: /policies/contact-information
          - listitem [ref=f7e266]:
            - text: ·
            - link "Cancellation policy" [ref=f7e268] [cursor=pointer]:
              - /url: /policies/subscription-policy
  - button "Toggle WhatsApp Chat" [ref=f7e270] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Shopify Checkout Flow', async ({ page }) => {
  4  | 
  5  |     // Store Login 
  6  |     await page.goto('https://testautoapp.myshopify.com/password');
  7  |     await page.waitForLoadState('networkidle');
  8  |     await page .getByRole('textbox', { name: 'Enter store password' }) .fill('la123');
  9  | 
  10 |     await page.getByRole('button', { name: 'Enter' }).click();
  11 | 
  12 |     // Product Selection 
  13 |     await page.getByRole('link', { name: 'Shop products' }).click();
  14 |     await page.getByRole('link', { name: '-MAN Trousers' }).click();
  15 | 
  16 |     // // Buy Now 
  17 |     // const buyNowButton = page.locator('shopify-buy-it-now-button').getByRole('button', { name: 'Buy it now' });
  18 |     // buyNowButton.click();
  19 |     // await page.goto("https://testautoapp.myshopify.com/products/first-omnitrix?pr_prod_strat=collection_fallback&pr_rec_id=72f3af8fd&pr_rec_pid=11747472179518&pr_ref_pid=12060656501054&pr_seq=uniform");
  20 | 
  21 | 
  22 |     // Contact Information 
> 23 |     await page.getByRole('textbox', { name: 'Email' }).fill('ts@gmail.com');
     |                                                        ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  24 | 
  25 |     await page
  26 |         .getByRole('checkbox', { name: 'Email me with news and offers' })
  27 |         .check();
  28 | 
  29 |     // Shipping Information 
  30 |     await page
  31 |         .getByRole('textbox', { name: 'First name (optional)' })
  32 |         .fill('T');
  33 | 
  34 |     await page
  35 |         .getByRole('textbox', { name: 'Last name' })
  36 |         .fill('S');
  37 | 
  38 |     await page
  39 |         .getByRole('combobox', { name: 'Address' })
  40 |         .fill('123 Test Street');
  41 | 
  42 |     await page
  43 |         .getByRole('textbox', { name: /Apartment/i })
  44 |         .fill('Flat 101');
  45 | 
  46 |     await page
  47 |         .getByRole('textbox', { name: 'City' })
  48 |         .fill('Downtown');
  49 | 
  50 |     await page
  51 |         .getByRole('textbox', { name: 'PIN code' })
  52 |         .fill('641606');
  53 | 
  54 |     await page
  55 |         .getByRole('textbox', { name: 'Phone' })
  56 |         .fill('8242852999');
  57 | 
  58 |     // Scroll to Payment Section 
  59 |     await page.evaluate(() => {
  60 |         window.scrollTo(0, document.body.scrollHeight);
  61 |     });
  62 | 
  63 |     // Preferences 
  64 |     await page
  65 |         .getByRole('checkbox', { name: /Save this information/i })
  66 |         .check();
  67 | 
  68 |     await page
  69 |         .getByRole('checkbox', { name: /Accept for the marketing/i })
  70 |         .check();
  71 | 
  72 |     // Payment Frames 
  73 |     const cardFrame = page
  74 |         .locator('iframe[name*="card-fields-number"]')
  75 |         .contentFrame();
  76 | 
  77 |     const expiryFrame = page
  78 |         .locator('iframe[name*="expiry"]')
  79 |         .contentFrame();
  80 | 
  81 |     const cvvFrame = page
  82 |         .locator('iframe[name*="verification_value"]')
  83 |         .contentFrame();
  84 | 
  85 |     // Card Details 
  86 |     await cardFrame.getByRole('textbox').fill('1');
  87 |     await expiryFrame.getByRole('textbox').fill('02 / 35');
  88 |     await cvvFrame.getByRole('textbox').fill('997');
  89 | 
  90 |     // Submit Payment 
  91 |     const payNowButton = page.getByRole('button', { name: 'Pay now' });
  92 | 
  93 |     await expect(payNowButton).toBeVisible();
  94 |     await payNowButton.click();
  95 | 
  96 |     await page.pause();
  97 | });
  98 | 
  99 | 
```