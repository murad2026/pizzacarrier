# carrierforpizza.com

The Pizza Carrier website is a static site (HTML, CSS and vanilla JS) with no build step. It is hosted on GitHub Pages.

```
index.html            main page
feedback/index.html   Test Drive feedback form (noindex)
404.html
css/styles.css
js/config.js          ← all IDs and keys go here
js/main.js            forms, analytics, chat, video, ?src=flyer
assets/               logo.svg, logo-on-dark.svg, favicon.svg, og-image.png, apple-touch-icon.png
docs/                 brief, approved copy, email templates
CNAME                 (add back when switching DNS: one line "carrierforpizza.com")
```

Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000

## 1. Configuration (`js/config.js`)

Any value that still starts with `YOUR_` is treated as not configured, and that feature stays off.

| Key | Where to get it |
|---|---|
| `WEB3FORMS_ACCESS_KEY` | https://web3forms.com → enter **info@carrierforpizza.com** → the key arrives by email. All forms are delivered to that address. Until this is set, forms show the error message. |
| `GA4_MEASUREMENT_ID` | Google Analytics → Admin → Data streams → Web → `G-XXXXXXXXXX` |
| `CLARITY_PROJECT_ID` | https://clarity.microsoft.com → sign in with info@carrierforpizza.com (Microsoft) → New project → URL carrierforpizza.com → Settings → Overview → Project ID. Gives session recordings and heatmaps; filter by custom tag `src = flyer`. |
| `TAWK_PROPERTY_ID`, `TAWK_WIDGET_ID` | tawk.to → Administration → Chat Widget → the embed link `https://embed.tawk.to/<PROPERTY_ID>/<WIDGET_ID>` |
| `VIDEO_URL` | A YouTube link (best to upload as Unlisted) or the path to an MP4 in `assets/video/`. Currently `assets/video/pizza-carrier-v5.mp4` (the Wrong/Right video). |
| `VIDEO_POSTER` | Still image shown before Play. Currently `assets/video/poster-v5.jpg`. |
| `PAYPAL_CLIENT_ID` | PayPal REST app Client ID (developer.paypal.com → Apps & Credentials → **Live** → app). Public by design; never put the Secret anywhere in this repo. When set, "Order cases" shows an order summary and PayPal / card buttons; after payment the order (with the PayPal transaction ID) is emailed via Web3Forms. Currently the **Live** ID (real payments). |
| `PAYPAL_TEST_MODE` | `true` while the Client ID is a Sandbox one: checkout shows a "Test mode" note and order emails are marked "TEST PAYMENT — DO NOT SHIP". Set to `false` together with the Live Client ID. |
| `PRICE_PER_CASE`, `SHIPPING_PER_ORDER` | Prices used in checkout (USD): $35 per case, $5.99 shipping per order. Keep in sync with the text on the page. |
| `PROMO_CODES` | Promo codes for online orders: SHA-256 of the code in upper case + percent off cases (shipping is not discounted). Hash a new code with `echo -n CODE \| sha256sum`. Current: the 10% feedback-reward code. |

GA4 (and Clarity) events: `test_drive_submit`, `order_submit`, `feedback_submit`, `flyer_visit`, `phone_click`, `email_click`.

## 2. Flyer QR code

The QR code should point to **https://carrierforpizza.com/?src=flyer**. This sends a `flyer_visit` event to GA4 and puts `src=flyer` in the form emails.

## 3. Deploy on GitHub Pages

1. Repo → Settings → Pages → Source: *Deploy from a branch*, then choose `main` / `/ (root)`.
2. For the preview, the site is at https://murad2026.github.io/pizzacarrier/. When switching DNS, add a `CNAME` file containing `carrierforpizza.com` and set Custom domain to the same.
3. After DNS works, turn on **Enforce HTTPS**.

## 4. DNS at GoDaddy

Change **only** these records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | murad2026.github.io |

Delete the old `A @ → WebsiteBuilder Site` record (or the Airo record that replaces it).

⚠️ **Do NOT touch** the MX, `autodiscover`, TXT (SPF / `MS=`) or `_dmarc` records. They are the Microsoft 365 mailbox info@carrierforpizza.com.

## 5. Logo replacement

The header and favicon use `assets/logo.svg`. The footer uses `assets/logo-on-dark.svg`. `assets/favicon.svg`, `og-image.png` and `apple-touch-icon.png` are temporary. Replace them once the client approves the final logo.

## 6. Waiting on the client

- Car scenes for the video (current video: door scenes + end card); final logo on the end card
- Online payment on the site (client asked for PayPal / Venmo; not in the phase 1 contract, to be discussed)
- Final logo (client: current icon looks like a construction crane, rework it)
- Written consent from Dina's Pizza and Avon's Best Pizza & Grill for the "Already in use" photos, plus their approved quote (see `docs/references.md`). Get it before the DNS switch.
