# UnoCX Login – Test Plan

| Item | Detail |
|---|---|
| Application | UnoCX (OmniFlow – WhatsApp & Omnichannel Admin UI) |
| Page under test | http://dev.unocx.in/login |
| Auth provider | Firebase Authentication (email/password + Google) |
| Test account | `tharun@laconfianzatech.com` (override with `UNOCX_EMAIL` / `UNOCX_PASSWORD` env vars) |
| Browsers | Chromium (Chrome), Firefox, WebKit (Safari) |
| Automation | [tests/Unox/Unoxlogin.spec.js](../tests/Unox/Unoxlogin.spec.js) – TC IDs below match test titles |

## Page inventory (as observed)

| Element | Locator | Notes |
|---|---|---|
| Heading | `h1` "Sign in" + "Welcome back. Use your work email." | |
| Work email | `#si-email`, `type=email`, placeholder `you@company.com`, required | |
| Password | `#si-pw`, `type=password`, required | |
| Show/Hide toggle | button `aria-label="Show"` → `"Hide"` | |
| Forgot password? | button (above password field) | |
| Keep me signed in | checkbox, **checked by default** | Acts as "Remember me" |
| Sign in | submit button | |
| Continue with Google | button | Social login |
| Create an account | button | |
| Footer | Terms · Privacy · Help links | `href="#"` |
| Error feedback | Toast "Login failed" / "Incorrect email or password. Please try again." | Also announced in an `aria-live` alert |
| Post-login | Redirects to `/` – "Omnichannel Support / Unified Customer Command Desk" | Sign Out under user menu |

Legend for **Auto**: ✅ automated · ⚙️ automated, opt-in · 🖐 manual

---

## 1. Functional – Positive

| ID | Scenario | Steps | Expected result | Priority | Auto |
|---|---|---|---|---|---|
| TC-01 | Valid credentials login | Enter valid email + password → click **Sign in** | Redirect to `/`; dashboard and user name shown | P1 | ✅ |
| TC-02 | Submit with Enter key | Fill credentials → press **Enter** in password | Logged in | P2 | ✅ |
| TC-03 | Email case-insensitive | Enter email in UPPERCASE + valid password | Logged in | P2 | ✅ |
| TC-04 | "Keep me signed in" default | Open login page | Checkbox is checked | P3 | ✅ |
| TC-05 | Keep me signed in = ON | Login with box checked → close & reopen browser → open `/` | Still logged in | P1 | ✅ |
| TC-06 | Keep me signed in = OFF | Uncheck box → login → close & reopen browser → open `/` | Redirected to `/login` | P1 | ✅ |
| TC-07 | Forgot password redirection | Enter email → click **Forgot password?** | Reset page/dialog opens, or reset email is sent with confirmation | P1 | ✅ (known defect) |
| TC-08 | Session in new tab | Login → open `/` in a new tab | New tab is logged in | P2 | ✅ |
| TC-09 | /login while logged in | Login → navigate to `/login` | Redirected to `/` | P2 | ✅ |
| TC-10 | Session survives refresh | Login → F5 | Still logged in | P2 | ✅ |
| TC-11 | Sign out propagates across tabs | Login in tab A & B → Sign Out in A → refresh B | B redirected to `/login` | P2 | ✅ |
| TC-M1 | Google login | Click **Continue with Google** → choose account | Google OAuth popup; on consent, logged in | P2 | 🖐 |
| TC-M2 | Create an account link | Click **Create an account** | Sign-up form/page shown | P3 | 🖐 |
| TC-M3 | Session expiry | Stay idle beyond token lifetime (~1 h ID token) | Session refreshed silently or user sent to login with message | P3 | 🖐 |

## 2. Functional – Negative & Edge cases

| ID | Scenario | Input | Expected result | Priority | Auto |
|---|---|---|---|---|---|
| TC-12 | Wrong password | Valid email + `Wrong@Pass123` | Toast "Incorrect email or password"; stay on `/login` | P1 | ✅ |
| TC-13 | Unregistered email | `qa.nonexistent.user@…` + any password | Same generic error | P1 | ✅ |
| TC-14 | Both fields empty | — | Native "Please fill out this field" on email; no request | P1 | ✅ |
| TC-15 | Password empty | Valid email only | Validation on password | P1 | ✅ |
| TC-16 | Email empty | Password only | Validation on email | P1 | ✅ |
| TC-17 | Whitespace only | `"   "` in both | Not accepted; stays on login | P2 | ✅ |
| TC-18 | Malformed email | `tharun`, `tharun@`, `@domain.com`, `a@@b.com`, `a b.com` | Format validation error; no request | P2 | ✅ |
| TC-19 | Password case sensitivity | Correct password in lowercase | Rejected | P1 | ✅ |
| TC-20 | Spaces around email | `"  email  "` | Trimmed; login succeeds | P2 | ✅ |
| TC-21 | Spaces around password | `" password "` | Rejected (passwords not trimmed) | P2 | ✅ |
| TC-22 | SQL injection | `' OR '1'='1' --` in email / password / both | No bypass; generic error or format validation | P1 | ✅ |
| TC-22 | XSS | `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>`, `"><svg/onload=…>` | No script execution (no dialog); input not rendered as HTML | P1 | ✅ |
| TC-23 | Very long input | 5000-char email & password | Handled gracefully; no crash/hang | P3 | ✅ |
| TC-24 | Unicode / emoji | `pässwörd😀测试` | Normal rejection message | P3 | ✅ |
| TC-25 | Double-click Sign in | Double-click submit with valid creds | Single login; no error/duplicate state | P3 | ✅ |
| TC-26 | Show/Hide toggle | Type password → Show → Hide | `type` toggles password↔text, aria-label Show↔Hide, value preserved | P2 | ✅ |
| TC-27 | Submit while unmasked | Show password → Sign in | Login still works | P3 | ✅ |
| TC-28 | Account lockout / throttling | 15 consecutive wrong passwords (throwaway email) | Toast "Login failed: Too many unsuccessful attempts. Please try again later." (Firebase `TOO_MANY_ATTEMPTS_TRY_LATER`); correct password also blocked until cooldown – **observed working** | P1 | ⚙️ `RUN_LOCKOUT=1` |
| TC-M4 | Lockout recovery | After TC-28, wait cooldown / reset password | Account usable again | P2 | 🖐 |
| TC-M5 | Copy/paste from password | Try Ctrl+C on masked password | Copy blocked/masked content | P3 | 🖐 |

> ⚠️ TC-12, 13, 19, 21, 22, 23, 24 and 41 test server-side rejection, which doesn't vary by browser. They run on **Chromium only**, which keeps each full run to about 4 wrong-password attempts against the real account.
>
> ⚠️ TC-28 is opt-in. Firebase throttles by account **and IP**, so running it can temporarily block the valid-login tests from the same machine.

## 3. UI/UX & Responsiveness

| ID | Scenario | Expected result | Priority | Auto |
|---|---|---|---|---|
| TC-29 | Labels, placeholders, text | "Sign in" h1, subtitle, "Work email", "Password", placeholder `you@company.com`, "Keep me signed in", all buttons and footer links visible | P2 | ✅ |
| TC-30 | Alignment | Email, password and Sign in share left edge and width; vertical order email → password → button | P3 | ✅ |
| TC-31 | Tab order | Email → Forgot password? → Password → Show → Checkbox → Sign in → Google → Create account | P2 | ✅ (Chromium, Firefox) |
| TC-32 | Keyboard-only login | Complete login with keyboard only | P2 | ✅ |
| TC-33 | Responsive viewports | 375×667, 390×844, 768×1024, 1920×1080: fields in viewport, no horizontal scroll, Sign in ≥ 40 px tall | P2 | ✅ |
| TC-34 | Mobile layout | Marketing side panel hidden on mobile | P3 | ✅ |
| TC-M6 | Visual focus indicator | Focus ring visible on each focusable element | P3 | 🖐 |
| TC-M7 | Screen reader | Fields announced with labels; error announced via `aria-live` | P3 | 🖐 |
| TC-M8 | Zoom 200% / color contrast | Layout usable; contrast WCAG AA | P3 | 🖐 |
| TC-M9 | Browser autofill | Saved credentials autofill and log in correctly | P3 | 🖐 |

> ℹ️ Usability note: **Forgot password?** comes *before* the password field in tab order, so keyboard users have to tab past it. Consider moving it after the password field in the DOM.

## 4. Security & Performance

| ID | Scenario | Expected result | Priority | Auto |
|---|---|---|---|---|
| TC-35 | Password masking | `type=password` by default; plaintext never rendered in page | P1 | ✅ |
| TC-36 | No password storage | Password absent from URL, localStorage, sessionStorage | P1 | ✅ |
| TC-37 | HTTPS | Login served over HTTPS; HTTP redirected (HSTS) | P1 | ✅ (known defect) |
| TC-38 | Token not in URL | Auth tokens never sent as URL query parameters | P1 | ✅ (known defect) |
| TC-39 | Back after logout | Sign Out → browser Back → no protected content; `/` redirects to login | P1 | ✅ |
| TC-40 | Protected route guard | Unauthenticated visit to `/` → `/login` | P1 | ✅ |
| TC-41 | No user enumeration | Same message for wrong password and unknown email | P2 | ✅ |
| TC-42 | Page load time | Login page usable < 5 s | P2 | ✅ |
| TC-43 | Login response time | Click Sign in → dashboard < 5 s (observed ≈ 3 s) | P2 | ✅ |
| TC-M10 | Load test | 50 concurrent logins: p95 < 5 s, no errors (use k6/JMeter) | P3 | 🖐 |
| TC-M11 | CSRF / clickjacking | `X-Frame-Options`/CSP `frame-ancestors` set | P2 | 🖐 |

---

## Defects found during exploration (22-Oct-2026)

| # | Severity | Finding | Test |
|---|---|---|---|
| D1 | High | **No HTTPS.** `https://dev.unocx.in` does not respond; credentials go to the app over plain HTTP (the Firebase call itself is HTTPS) | TC-37 |
| D2 | High | **Firebase ID token (JWT) sent in a URL query string** – `GET /api/events?token=eyJ…`. It can leak into server/proxy logs and browser history | TC-38 |
| D3 | Medium | **"Forgot password?" does nothing.** No navigation, dialog, toast or network request, with or without an email entered | TC-07 |
| D4 | Medium | **"Keep me signed in" unchecked has no effect.** The session still survived a simulated browser restart in all 3 browsers on 2 runs. Confirm manually: uncheck, log in, fully close the browser, reopen `/` | TC-06 |

Tests for known defects are marked `test.fail()`. They show as passing while the bug exists and will flag once it's fixed, so remove the marker at that point.

## How to run

```powershell
# all three browsers
npx playwright test tests/Unox/Unoxlogin.spec.js

# one browser
npx playwright test tests/Unox/Unoxlogin.spec.js --project=webkit

# include lockout test (Chromium only)
$env:RUN_LOCKOUT="1"; npx playwright test tests/Unox/Unoxlogin.spec.js --project=chromium -g "TC-28"

npx playwright show-report
```
