/*
 * Pizza Carrier — site configuration.
 * Replace each placeholder with the real value. Anything still starting with
 * "YOUR_" is treated as "not configured" and the matching feature stays off.
 * See README.md for where each value comes from.
 */
window.SITE_CONFIG = {
  // Web3Forms access key (web3forms.com, registered to info@carrierforpizza.com)
  WEB3FORMS_ACCESS_KEY: "3b8f7ce0-b965-4b10-b7ba-f9d6bf82cedb",

  // Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX"
  GA4_MEASUREMENT_ID: "G-Z90T0TJ252",

  // Microsoft Clarity project ID (clarity.microsoft.com → Settings → Overview)
  CLARITY_PROJECT_ID: "z4rnea72gx",

  // Tawk.to live chat: from the widget embed code
  // https://embed.tawk.to/<PROPERTY_ID>/<WIDGET_ID>
  TAWK_PROPERTY_ID: "6ae1dfbc3c2d1a34740b058e",
  TAWK_WIDGET_ID: "1k6153u3p",

  // Hero video: a YouTube link (https://www.youtube.com/watch?v=...) or a
  // self-hosted MP4 path (e.g. "assets/video/pizza-carrier-v5.mp4").
  // Leave as is to show the "Video coming soon" poster.
  VIDEO_URL: "assets/video/pizza-carrier-v5.mp4",

  // Still image shown on the video block before Play (optional)
  VIDEO_POSTER: "assets/video/poster-v5.jpg",

  // PayPal (developer.paypal.com → Apps & Credentials → Live → app → Client ID).
  // The Client ID is public by design; never put the Secret here.
  // When set, "Order cases" shows PayPal / card checkout after the form.
  PAYPAL_CLIENT_ID: "BAAFaRIiL3nzody9J5u0c7E-uSQ5j3ufJ5d31nZS8lwTVIiUm9rOcnU5KZ-UGuZlibmPMEr9Ce3I7KPL6k",
  // true while PAYPAL_CLIENT_ID is a Sandbox (test) ID: checkout shows a
  // "test mode" note and no real money moves. Set false with the Live ID.
  PAYPAL_TEST_MODE: false,
  PRICE_PER_CASE: 35,      // USD per case of 300 carriers
  SHIPPING_PER_ORDER: 5.99, // USD, flat per order

  // Promo codes for "Order cases": SHA-256 of the code in UPPER CASE, so the
  // code itself is not readable in the page source. Percent off the cases
  // (shipping not discounted). Make a hash: echo -n CODE | sha256sum
  // The client sends the code by email; order emails show which code was used.
  PROMO_CODES: [
    { sha256: "7838ff966405905a0ea4cd26897ed2fae6d8dd77416cf3d5c318a47cbdba64ea", percent: 10 } // feedback reward
  ]
};
