# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Pingcart\morderconfrm.spec.js >> Shopify Checkout Flow - 5 tabs per browser
- Location: tests\Pingcart\morderconfrm.spec.js:79:5

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f1e9]:
  - generic [ref=f1e10]:
    - heading "testautoapp" [level=2] [ref=f1e11]
    - paragraph [ref=f1e12]: This store is password protected. Use the password to enter the store.
  - generic [ref=f1e14]:
    - generic [ref=f1e16]:
      - generic [ref=f1e17]: Enter store password
      - textbox "Enter store password" [ref=f1e19]
    - button "Enter" [ref=f1e20] [cursor=pointer]
  - generic [ref=f1e23]:
    - text: Are you the store owner?
    - link "Log in here" [ref=f1e24] [cursor=pointer]:
      - /url: /admin
```