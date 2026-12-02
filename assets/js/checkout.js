// =====================================================================
//  LOOPSY – checkout.js
//  Sends the order to Formspree (same form + same email format as before).
// =====================================================================
(function () {
  const form = $('#coForm');
  const govSel = $('#gov');
  govSel.innerHTML = '<option value="" disabled selected>Choose your area</option>'
    + Object.entries(DELIVERY_FEES).map(([k, d]) => `<option value="${k}">${esc(d.label)} — ${money(d.fee)} delivery</option>`).join('');

  const fee = () => DELIVERY_FEES[govSel.value]?.fee ?? null;

  /* ---- discount code (items only, never delivery) ---- */
  const CODE_KEY = 'loopsy-code';
  let appliedCode = null;
  try { const c = localStorage.getItem(CODE_KEY); if (c && DISCOUNT_CODES[c]) appliedCode = c; } catch { /* ignore */ }
  const discountFor = (sub) => (appliedCode ? Math.round(sub * DISCOUNT_CODES[appliedCode]) / 100 : 0);

  function drawCode() {
    const box = $('#codeBox');
    if (!box) return;
    if (appliedCode) {
      box.innerHTML = `<div class="code-applied">${icon('check')}<span><strong>${appliedCode}</strong> applied · ${DISCOUNT_CODES[appliedCode]}% off your items</span>
        <button type="button" id="codeRemove">Remove</button></div>`;
      $('#codeRemove').addEventListener('click', () => { appliedCode = null; try { localStorage.removeItem(CODE_KEY); } catch { /* */ } drawCode(); renderSummary(); });
    } else {
      let saved = '';
      try { saved = localStorage.getItem('loopsy-code-suggest') || ''; } catch { /* */ }
      box.innerHTML = `<div class="code-row">
          <label class="sr-only" for="codeInput">Discount code</label>
          <input class="field" id="codeInput" placeholder="Discount code" autocomplete="off" autocapitalize="characters" value="${esc(saved)}">
          <button class="btn btn-dark" type="button" id="codeApply">Apply</button>
        </div><p class="err" id="codeErr" hidden>That code isn't valid. Check the spelling and try again.</p>`;
      const apply = () => {
        const v = $('#codeInput').value.trim().toUpperCase();
        if (!DISCOUNT_CODES[v]) { $('#codeErr').hidden = false; $('#codeInput').classList.add('error'); return; }
        appliedCode = v;
        try { localStorage.setItem(CODE_KEY, v); } catch { /* */ }
        drawCode(); renderSummary(); toast(`${v} applied · ${DISCOUNT_CODES[v]}% off`);
      };
      $('#codeApply').addEventListener('click', apply);
      $('#codeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); apply(); } });
      $('#codeInput').addEventListener('input', () => { $('#codeErr').hidden = true; $('#codeInput').classList.remove('error'); });
    }
  }

  function renderSummary() {
    const cart = getCart();
    if (!cart.length) {
      $('#coMain').innerHTML = `<div class="empty-state">${icon('bag')}<p>Your bag is empty.</p><a class="btn" href="bags.html">Start shopping</a></div>`;
      return;
    }
    const sub = cartTotal(cart);
    const f = fee();
    $('#summaryLines').innerHTML = cart.map((i) => `
      <div class="summary-line">
        <div class="thumb"><img src="${imgSrc(lineImage(i))}" alt="" width="56" height="68"><b>${i.qty}</b></div>
        <div><strong>${esc(PRODUCTS[i.id]?.name || i.name)}</strong>
          ${i.variant ? `<small>${esc(i.variant)}</small>` : ''}${i.note ? `<small>${esc(i.note)}</small>` : ''}</div>
        <span>${money(i.price * i.qty)}</span>
      </div>`).join('');
    const disc = discountFor(sub);
    const total = sub - disc + (f || 0);
    $('#totals').innerHTML = `
      <div><span>Subtotal</span><span>${money(sub)}</span></div>
      ${disc ? `<div class="disc"><span>Discount (${appliedCode} · ${DISCOUNT_CODES[appliedCode]}% off items)</span><span>−${money(disc)}</span></div>` : ''}
      <div class="${f === null ? 'muted' : ''}"><span>Delivery</span><span>${f === null ? 'Choose your area' : money(f)}</span></div>
      <div class="grand"><span>Total</span><span>${money(total)}</span></div>`;
    $('#toggleTotal').textContent = money(total);
    $('#payTotal').textContent = money(total);
  }

  // order summary is folded on phones
  $('#summaryToggle').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const openNow = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', openNow);
    $('#summaryBody').hidden = !openNow;
    btn.querySelector('span').textContent = openNow ? 'Hide order summary' : 'Show order summary';
  });

  govSel.addEventListener('change', () => { valid('gov'); renderSummary(); });

  const RULES = {
    gov: (v) => !!v,
    firstName: (v) => v.trim().length > 0,
    lastName: (v) => v.trim().length > 0,
    city: (v) => v.trim().length > 0,
    street: (v) => v.trim().length > 0,
    phone: (v) => v.replace(/[^\d]/g, '').length >= 7,
  };
  function valid(id) {
    const el = document.getElementById(id);
    const ok = RULES[id](el.value);
    el.closest('.form-field').classList.toggle('invalid', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  Object.keys(RULES).forEach((id) => {
    document.getElementById(id).addEventListener('blur', () => { if (document.getElementById(id).value) valid(id); });
  });

  function orderText(cart, d) {
    const sub = cartTotal(cart);
    const disc = discountFor(sub);
    const lines = cart.map((i) => {
      const v = i.variant ? ` (${i.variant})` : '';
      const n = i.note ? ` [${i.note}]` : '';
      return `• ${PRODUCTS[i.id]?.name || i.name}${v}${n} × ${i.qty} = $${(i.price * i.qty).toFixed(2)}`;
    }).join('\n');
    return [
      'New Loopsy Order', '', '— Items —', lines, '',
      `Subtotal: $${sub.toFixed(2)}`,
      ...(disc ? [`Discount (${appliedCode}, ${DISCOUNT_CODES[appliedCode]}% off items): -$${disc.toFixed(2)}`] : []),
      `Delivery (${d.govLabel}): $${d.fee.toFixed(2)}`,
      `Total: $${(sub - disc + d.fee).toFixed(2)}`, '',
      '— Delivery Details —',
      `Name: ${d.firstName} ${d.lastName}`,
      `Governorate: ${d.govLabel}`,
      `City: ${d.city}`,
      `Street: ${d.street}`,
      `Phone: ${d.phone}`, '',
      `Payment: ${d.payment}`,
    ].join('\n');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cart = getCart();
    if (!cart.length) return;
    const bad = Object.keys(RULES).filter((id) => !valid(id));
    const pay = form.querySelector('input[name="payment"]:checked');
    $('#payErr').hidden = !!pay;
    if (bad.length || !pay) {
      const first = bad.length ? document.getElementById(bad[0]) : $('.pay-options');
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (bad.length) setTimeout(() => first.focus({ preventScroll: true }), 300);
      return;
    }

    const d = {
      firstName: $('#firstName').value.trim(), lastName: $('#lastName').value.trim(),
      city: $('#city').value.trim(), street: $('#street').value.trim(), phone: $('#phone').value.trim(),
      govLabel: DELIVERY_FEES[govSel.value].label, fee: fee(),
      payment: pay.value === 'whish' ? 'Whish Money' : 'Cash on Delivery',
    };
    const sub = cartTotal(cart);
    const disc = discountFor(sub);
    const total = `$${(sub - disc + d.fee).toFixed(2)}`;

    const btn = $('#placeBtn');
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Placing your order…';
    try {
      const res = await fetch(SHOP.ordersForm, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: `New Loopsy Order – ${d.firstName} ${d.lastName}`,
          name: `${d.firstName} ${d.lastName}`,
          phone: d.phone,
          governorate: d.govLabel,
          city: d.city,
          street: d.street,
          payment: d.payment,
          total,
          discount_code: appliedCode || 'none',
          discount: disc ? `-$${disc.toFixed(2)}` : '$0',
          order_summary: orderText(cart, d),
        }),
      });
      if (!res.ok) throw new Error('Order failed');
      try { localStorage.removeItem(CART_KEY); localStorage.removeItem(CODE_KEY); } catch { /* ignore */ }
      renderCart();
      $('#coMain').innerHTML = `
        <div class="done">
          <div class="done-icon">${icon('check')}</div>
          <h1>Thank you, ${esc(d.firstName)}!</h1>
          <p>We've received your order (${total}) and will be in touch on ${esc(d.phone)} shortly to confirm delivery details.</p>
          <a class="btn" href="index.html">Keep shopping</a>
        </div>`;
      window.scrollTo({ top: 0 });
    } catch {
      btn.disabled = false;
      btn.innerHTML = label;
      toast('Something went wrong — please try again');
      $('#orderErr').hidden = false;
    }
  });

  drawCode();
  renderSummary();
  document.addEventListener('cart:change', renderSummary);
})();
