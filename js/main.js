/* Pizza Carrier — site behaviour (no framework, no build step). */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var params = new URLSearchParams(window.location.search);
  var SRC = (params.get("src") || "").slice(0, 60);

  function isSet(v) {
    return typeof v === "string" && v.trim() !== "" && v.indexOf("YOUR_") !== 0;
  }

  /* ---------- Analytics (GA4) ---------- */
  var gaReady = false;
  function loadGA() {
    if (!isSet(CFG.GA4_MEASUREMENT_ID)) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CFG.GA4_MEASUREMENT_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CFG.GA4_MEASUREMENT_ID);
    gaReady = true;
  }
  function track(name, data) {
    if (gaReady && typeof window.gtag === "function") window.gtag("event", name, data || {});
    if (typeof window.clarity === "function") window.clarity("event", name);
  }

  /* ---------- Microsoft Clarity (session recordings, heatmaps) ---------- */
  function loadClarity() {
    if (!isSet(CFG.CLARITY_PROJECT_ID)) return;
    window.clarity = window.clarity || function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.clarity.ms/tag/" + encodeURIComponent(CFG.CLARITY_PROJECT_ID);
    document.head.appendChild(s);
    var src = new URLSearchParams(location.search).get("src");
    if (src) window.clarity("set", "src", src); // filter recordings by "src = flyer"
  }

  /* ---------- Phone / email clicks ---------- */
  function setupContactClicks() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
      if (!a) return;
      var isPhone = a.getAttribute("href").indexOf("tel:") === 0;
      track(isPhone ? "phone_click" : "email_click", { link_location: a.closest("section, header, footer") ? (a.closest("section, header, footer").id || a.closest("section, header, footer").tagName.toLowerCase()) : "page" });
    });
  }

  /* ---------- Live chat (Tawk.to) ---------- */
  function loadTawk() {
    if (!isSet(CFG.TAWK_PROPERTY_ID) || !isSet(CFG.TAWK_WIDGET_ID)) return;
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://embed.tawk.to/" + encodeURIComponent(CFG.TAWK_PROPERTY_ID) + "/" + encodeURIComponent(CFG.TAWK_WIDGET_ID);
    s.charset = "UTF-8";
    s.setAttribute("crossorigin", "*");
    document.body.appendChild(s);
  }

  /* ---------- Hero video ---------- */
  function youTubeId(url) {
    var m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : null;
  }
  function setupVideo() {
    var frame = document.getElementById("video-frame");
    var play = document.getElementById("video-play");
    var label = document.getElementById("video-label");
    if (!frame || !play) return;
    var url = CFG.VIDEO_URL;

    if (!isSet(url)) {
      play.setAttribute("aria-disabled", "true");
      play.setAttribute("aria-label", "Video coming soon");
      play.querySelector(".video-play-icon").hidden = true;
      return;
    }
    label.textContent = "Watch the video";
    if (isSet(CFG.VIDEO_POSTER)) {
      play.style.backgroundImage = "url('" + CFG.VIDEO_POSTER + "')";
      play.classList.add("has-poster");
    }
    play.addEventListener("click", function () {
      var yt = youTubeId(url);
      var el;
      if (yt) {
        el = document.createElement("iframe");
        el.src = "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&rel=0&playsinline=1";
        el.title = "Setting up a Pizza Carrier";
        el.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        el.allowFullscreen = true;
      } else {
        el = document.createElement("video");
        el.src = url;
        el.controls = true;
        el.autoplay = true;
        el.playsInline = true;
        if (isSet(CFG.VIDEO_POSTER)) el.poster = CFG.VIDEO_POSTER;
        el.setAttribute("aria-label", "Setting up a Pizza Carrier");
      }
      frame.replaceChildren(el);
      track("video_play", { src: SRC || "direct" });
    });
  }

  /* ---------- Visitors from the flyer QR code (?src=flyer) ---------- */
  // Flyer QR codes: front ?src=flyer → video, back ?src=flyer-order → order form
  function setupFlyer() {
    if (SRC === "flyer-order") {
      var radio = document.querySelector('#order-form input[name="mode"][value="order"]');
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event("change")); }
      var o = document.getElementById("order");
      if (o) o.scrollIntoView({ block: "start" });
      track("flyer_visit", { src: "flyer-order" });
      return;
    }
    if (SRC !== "flyer") return;
    document.body.classList.add("is-flyer");
    var v = document.getElementById("video");
    if (v) v.scrollIntoView({ block: "center" });
    track("flyer_visit", { src: "flyer" });
  }

  /* ---------- Forms (Web3Forms) ---------- */
  function fieldError(input, msg) {
    var id = input.id + "-err";
    var existing = document.getElementById(id);
    if (!msg) {
      input.removeAttribute("aria-invalid");
      if (existing) existing.remove();
      var desc = (input.getAttribute("aria-describedby") || "").replace(id, "").trim();
      if (desc) input.setAttribute("aria-describedby", desc); else input.removeAttribute("aria-describedby");
      return;
    }
    input.setAttribute("aria-invalid", "true");
    if (!existing) {
      existing = document.createElement("p");
      existing.className = "field-error";
      existing.id = id;
      var host = input.closest(".field") || input.closest(".check") || input.parentNode;
      host.appendChild(existing);
      input.setAttribute("aria-describedby", ((input.getAttribute("aria-describedby") || "") + " " + id).trim());
    }
    existing.textContent = msg;
  }

  function messageFor(input) {
    var v = input.validity;
    if (v.valueMissing) {
      if (input.type === "checkbox") return "Please confirm to continue.";
      if (input.tagName === "SELECT") return "Please choose an option.";
      return "This field is required.";
    }
    if (v.typeMismatch && input.type === "email") return "Please enter a valid email address.";
    if (v.patternMismatch && input.name === "zip") return "Please enter a 5-digit ZIP code.";
    if (v.rangeUnderflow || v.badInput || v.stepMismatch) return "Please enter a whole number of 1 or more.";
    return "Please check this field.";
  }

  function validate(form) {
    var firstBad = null;
    var inputs = form.querySelectorAll("input, select, textarea");
    Array.prototype.forEach.call(inputs, function (el) {
      if (el.type === "hidden" || el.closest(".hp") || el.closest("[hidden]")) { fieldError(el, null); return; }
      if (el.checkValidity()) { fieldError(el, null); }
      else { fieldError(el, messageFor(el)); if (!firstBad) firstBad = el; }
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function radioGroupsValid(form) {
    // Required radio groups on the feedback page
    var ok = true, first = null;
    form.querySelectorAll("fieldset[data-required]").forEach(function (fs) {
      var checked = fs.querySelector("input:checked");
      var err = fs.querySelector(".field-error");
      if (!checked) {
        ok = false;
        if (!err) { err = document.createElement("p"); err.className = "field-error"; fs.appendChild(err); }
        err.textContent = "Please choose an option.";
        if (!first) first = fs.querySelector("input");
      } else if (err) { err.remove(); }
    });
    if (first) first.focus();
    return ok;
  }

  function send(payload) {
    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || "Send failed"); return j; });
    });
  }

  function formToObject(form) {
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = typeof v === "string" ? v.trim() : v; });
    return data;
  }

  var ERROR_TEXT = "Something went wrong and your request wasn’t sent. Please try again, or call 781.888.2946 or email info@carrierforpizza.com.";

  /* Order / Test Drive form */
  function setupOrderForm() {
    var form = document.getElementById("order-form");
    if (!form) return;
    var submit = document.getElementById("order-submit");
    var errorBox = document.getElementById("order-error");
    var success = document.getElementById("order-success");
    var cases = document.getElementById("f-cases");
    var feedback = document.getElementById("f-feedback");

    form.elements.src.value = SRC;
    form.elements.page_url.value = window.location.href;

    function mode() { return form.querySelector('input[name="mode"]:checked').value; }

    function applyMode(m) {
      var isOrder = m === "order";
      form.querySelectorAll('[data-only="order"]').forEach(function (el) { el.hidden = !isOrder; });
      form.querySelectorAll('[data-only="testdrive"]').forEach(function (el) { el.hidden = isOrder; });
      cases.required = isOrder;
      feedback.required = !isOrder;
      form.elements.form_type.value = isOrder ? "Order" : "Test Drive";
      submit.textContent = isOrder ? "Send my order" : "Request my Free Test Drive";
      fieldError(cases, null);
      fieldError(feedback, null);
    }

    form.querySelectorAll('input[name="mode"]').forEach(function (r) {
      r.addEventListener("change", function () { applyMode(mode()); });
    });

    // Buttons/links elsewhere on the page that pick a mode (data-mode)
    document.querySelectorAll("a[data-mode]").forEach(function (a) {
      a.addEventListener("click", function () {
        var target = form.querySelector('input[name="mode"][value="' + a.getAttribute("data-mode") + '"]');
        if (!target) return;
        if (!success.hidden) reopen();
        target.checked = true;
        applyMode(target.value);
      });
    });

    // After a successful send: show an empty form again (keeps the chosen mode)
    function reopen() {
      var m = mode();
      form.reset();
      form.querySelector('input[name="mode"][value="' + m + '"]').checked = true;
      form.elements.src.value = SRC;
      form.elements.page_url.value = window.location.href;
      applyMode(m);
      errorBox.hidden = true;
      success.hidden = true;
      form.hidden = false;
    }
    document.getElementById("order-again").addEventListener("click", function () {
      reopen();
      form.querySelector("input:not([type=hidden]):not([type=radio])").focus();
    });

    applyMode(mode());

    function money(v) { return "$" + v.toFixed(2); }

    // Resolves to { code, percent } for a valid promo code, null for an empty
    // field, or false for a code that does not match.
    function checkPromo(raw) {
      var code = (raw || "").trim().toUpperCase();
      if (!code) return Promise.resolve(null);
      var list = Array.isArray(CFG.PROMO_CODES) ? CFG.PROMO_CODES : [];
      if (!list.length || !(window.crypto && crypto.subtle)) return Promise.resolve(false);
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(code)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
        for (var i = 0; i < list.length; i++) {
          if (list[i] && list[i].sha256 === hex) return { code: code, percent: Number(list[i].percent) || 0 };
        }
        return false;
      });
    }
    function round2(v) { return Math.round(v * 100) / 100; }

    // Everything the email to the team needs, from the current form values
    function buildPayload(d, isOrder, n) {
      var place = d.city + ", " + d.state;
      var payload = {
        access_key: CFG.WEB3FORMS_ACCESS_KEY,
        subject: isOrder
          ? "[ORDER] " + n + " case" + (n === 1 ? "" : "s") + " — " + d.pizzeria_name + " — " + place
          : "[TEST DRIVE] " + d.pizzeria_name + " — " + place,
        from_name: "carrierforpizza.com",
        replyto: d.email,
        "Request type": isOrder ? "Order" : "Free Test Drive (50 carriers)",
        "Pizzeria name": d.pizzeria_name,
        "Contact name": d.name,
        Phone: d.phone,
        Email: d.email,
        "Shipping address": d.street + ", " + d.city + ", " + d.state + " " + d.zip,
        Comment: d.comment || "—",
        "Came from": d.src || "direct",
        "Page URL": d.page_url,
        botcheck: ""
      };
      if (isOrder) payload["Number of cases"] = String(n);
      else payload["Agreed to share feedback"] = "Yes";
      return payload;
    }

    function showSuccess(title, text) {
      document.getElementById("order-success-title").textContent = title;
      document.getElementById("order-success-text").textContent = text;
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }

    function showError(msg) {
      errorBox.textContent = msg || ERROR_TEXT;
      errorBox.hidden = false;
      errorBox.scrollIntoView({ block: "center" });
    }

    /* ----- PayPal checkout (only in "Order cases" mode, only if configured) ----- */
    var checkout = document.getElementById("checkout");
    var ppReady = null; // Promise for the SDK
    var pending = null; // { d, n, total } for the order being paid
    var payEnabled = isSet(CFG.PAYPAL_CLIENT_ID) && !!checkout;
    var PRICE = Number(CFG.PRICE_PER_CASE) || 35;
    var SHIP = Number(CFG.SHIPPING_PER_ORDER);
    if (isNaN(SHIP)) SHIP = 5.99;

    function loadPayPal() {
      if (ppReady) return ppReady;
      ppReady = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(CFG.PAYPAL_CLIENT_ID) +
          "&currency=USD&intent=capture&components=buttons";
        s.onload = function () { window.paypal ? resolve(window.paypal) : reject(new Error("PayPal SDK missing")); };
        s.onerror = function () { ppReady = null; reject(new Error("PayPal SDK failed to load")); };
        document.head.appendChild(s);
      });
      return ppReady;
    }

    var buttonsRendered = false;
    function renderButtons(paypal) {
      if (buttonsRendered) return;
      buttonsRendered = true;
      paypal.Buttons({
        style: { layout: "vertical", color: "gold", shape: "rect", label: "pay" },
        createOrder: function (data, actions) {
          var p = pending, d = p.d;
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [{
              description: ("Pizza Carrier — " + d.pizzeria_name).slice(0, 127),
              custom_id: (d.pizzeria_name + " / " + d.zip).slice(0, 127),
              amount: {
                currency_code: "USD",
                value: p.total.toFixed(2),
                breakdown: (function () {
                  var b = {
                    item_total: { currency_code: "USD", value: p.subtotal.toFixed(2) },
                    shipping: { currency_code: "USD", value: SHIP.toFixed(2) }
                  };
                  if (p.discount > 0) b.discount = { currency_code: "USD", value: p.discount.toFixed(2) };
                  return b;
                })()
              },
              items: [{
                name: "Pizza Carrier — case of 300 carriers",
                quantity: String(p.n),
                unit_amount: { currency_code: "USD", value: PRICE.toFixed(2) },
                category: "PHYSICAL_GOODS"
              }]
            }],
            application_context: { brand_name: "Pizza Carrier", shipping_preference: "NO_SHIPPING" }
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (res) {
            var p = pending;
            var cap = res && res.purchase_units && res.purchase_units[0] &&
              res.purchase_units[0].payments && res.purchase_units[0].payments.captures &&
              res.purchase_units[0].payments.captures[0];
            var txn = cap ? cap.id : (res && res.id) || "—";
            var payer = res && res.payer && res.payer.email_address;
            var payload = buildPayload(p.d, true, p.n);
            payload.subject = (CFG.PAYPAL_TEST_MODE === true ? "[TEST PAYMENT — DO NOT SHIP] " : "[PAID] ") + payload.subject;
            payload["Payment"] = "PAID online via PayPal — " + money(p.total) + " (" + p.n + " × " + money(PRICE) +
              (p.discount > 0 ? " − " + money(p.discount) + " discount" : "") + " + " + money(SHIP) + " shipping)";
            if (p.promo) payload["Promo code"] = p.promo.code + " (" + p.promo.percent + "% off cases, −" + money(p.discount) + ")";
            payload["PayPal transaction ID"] = txn;
            payload["PayPal order ID"] = (res && res.id) || data.orderID || "—";
            if (payer) payload["PayPal payer email"] = payer;
            track("purchase", { transaction_id: txn, value: p.total, currency: "USD", cases: p.n, src: p.d.src || "direct" });
            // The money is already captured: thank the customer even if the email fails.
            send(payload).catch(function () {
              if (window.console) console.warn("Order email failed; PayPal txn " + txn);
            });
            showSuccess("Thank you! Your payment went through.",
              "Order total " + money(p.total) + ". PayPal transaction " + txn +
              ". We ship within 48 hours and will email you tracking details.");
          });
        },
        onError: function (err) {
          if (window.console) console.error(err);
          showError("The payment didn’t go through. Please try again, or contact us and we’ll help.");
        }
      }).render("#paypal-buttons");
    }

    function openCheckout(d, n, promo) {
      var subtotal = round2(n * PRICE);
      var discount = promo ? round2(subtotal * promo.percent / 100) : 0;
      pending = { d: d, n: n, subtotal: subtotal, discount: discount, promo: promo || null, total: round2(subtotal - discount + SHIP) };
      document.getElementById("co-items").textContent = n + " case" + (n === 1 ? "" : "s") + " × " + money(PRICE);
      document.getElementById("co-subtotal").textContent = money(subtotal);
      document.getElementById("co-discount-row").hidden = !(discount > 0);
      document.getElementById("co-discount-label").textContent = promo ? "Promo " + promo.code + " (" + promo.percent + "% off)" : "Discount";
      document.getElementById("co-discount").textContent = "−" + money(discount);
      document.getElementById("co-shipping").textContent = money(SHIP);
      document.getElementById("co-total").textContent = money(pending.total);
      document.getElementById("co-test").hidden = CFG.PAYPAL_TEST_MODE !== true;
      submit.hidden = true;
      checkout.hidden = false;
      setFieldsLocked(true);
      checkout.scrollIntoView({ block: "start", behavior: "smooth" });
      track("begin_checkout", { value: pending.total, currency: "USD", cases: n });
      var loading = document.getElementById("co-loading");
      loading.hidden = false;
      loadPayPal().then(function (paypal) {
        loading.hidden = true;
        renderButtons(paypal);
      }).catch(function () {
        loading.hidden = true;
        showError("Online payment is unavailable right now. Please try again later or contact us.");
      });
    }

    function closeCheckout() {
      if (!checkout) return;
      checkout.hidden = true;
      submit.hidden = false;
      setFieldsLocked(false);
      pending = null;
    }

    // While the buyer pays, the details they confirmed must not change
    function setFieldsLocked(lock) {
      form.querySelectorAll(".field-grid input, .field-grid select, .field-grid textarea, .mode-toggle input")
        .forEach(function (el) { el.disabled = lock; });
    }

    if (checkout) document.getElementById("co-edit").addEventListener("click", function () {
      closeCheckout();
      errorBox.hidden = true;
      form.querySelector(".field-grid input").focus();
    });

    var baseApplyMode = applyMode;
    applyMode = function (m) {
      baseApplyMode(m);
      if (payEnabled && m === "order") submit.textContent = "Continue to payment";
    };
    var baseReopen = reopen;
    reopen = function () { closeCheckout(); baseReopen(); };
    applyMode(mode());

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorBox.hidden = true;
      if (!validate(form)) return;

      var d = formToObject(form);
      if (d.website) return; // honeypot filled → silently drop

      var isOrder = mode() === "order";
      var n = parseInt(d.cases, 10) || 1;

      if (!isSet(CFG.WEB3FORMS_ACCESS_KEY)) {
        showError(ERROR_TEXT);
        if (window.console) console.warn("Web3Forms access key is not set in js/config.js");
        return;
      }

      if (isOrder && payEnabled) {
        var promoInput = document.getElementById("f-promo");
        checkPromo(d.promo).then(function (promo) {
          if (promo === false) {
            fieldError(promoInput, "This promo code isn’t valid. Check the code or leave the field empty.");
            promoInput.focus();
            return;
          }
          fieldError(promoInput, null);
          openCheckout(d, n, promo);
        });
        return;
      }

      var payload = buildPayload(d, isOrder, n);
      if (isOrder && d.promo) payload["Promo code (entered, not checked)"] = d.promo;
      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = "Sending…";

      send(payload).then(function () {
        showSuccess(
          isOrder ? "Thank you! Your order request is in." : "Thank you! Your Test Drive request is in.",
          isOrder ? "We’ll contact you to confirm the shipping cost and next steps." : "We’ll contact you to confirm shipping.");
        track(isOrder ? "order_submit" : "test_drive_submit", { src: d.src || "direct", cases: isOrder ? n : undefined });
      }).catch(function () {
        showError(ERROR_TEXT);
      }).then(function () {
        submit.disabled = false;
        submit.textContent = label;
      });
    });
  }

  /* Feedback form (/feedback/) */
  function setupFeedbackForm() {
    var form = document.getElementById("feedback-form");
    if (!form) return;
    var submit = form.querySelector('button[type="submit"]');
    var errorBox = document.getElementById("feedback-error");
    var success = document.getElementById("feedback-success");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorBox.hidden = true;
      var okFields = validate(form);
      var okRadios = radioGroupsValid(form);
      if (!okFields || !okRadios) return;
      var d = formToObject(form);
      if (d.website) return;

      if (!isSet(CFG.WEB3FORMS_ACCESS_KEY)) {
        errorBox.hidden = false;
        if (window.console) console.warn("Web3Forms access key is not set in js/config.js");
        return;
      }
      submit.disabled = true;
      send({
        access_key: CFG.WEB3FORMS_ACCESS_KEY,
        subject: "[FEEDBACK] " + d.pizzeria_name,
        from_name: "carrierforpizza.com",
        replyto: d.email,
        "Pizzeria name": d.pizzeria_name,
        Email: d.email,
        "Did pizzas stay level?": d.level,
        "Was it easy for staff/customers? (1–5)": d.ease,
        "Will you order a case?": d.order_intent,
        Comments: d.comments || "—",
        botcheck: ""
      }).then(function () {
        form.hidden = true;
        success.hidden = false;
        success.focus();
        track("feedback_submit", { order_intent: d.order_intent });
      }).catch(function () {
        errorBox.hidden = false;
      }).then(function () { submit.disabled = false; });
    });
  }

  /* ---------- Init ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  loadGA();
  loadClarity();
  setupContactClicks();
  setupVideo();
  setupOrderForm();
  setupFeedbackForm();
  setupFlyer();
  window.addEventListener("load", loadTawk);
})();
