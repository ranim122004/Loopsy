// =====================================================================
//  LOOPSY – site.js
//  Shared by every page: header, footer, menu, search, cart,
//  collection cards, plus the home page and category (shop) pages.
//  Product data lives in products.js (loaded before this file).
// =====================================================================

/* ---------- tiny helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => '$' + (Number.isInteger(n) ? n : Number(n).toFixed(2));
const productUrl = (id) => 'product.html?id=' + encodeURIComponent(id);

// Optimised images live at img/p/<name>-480.webp and -960.webp.
// A path with a normal extension (photos/bag.jpg) is used as-is.
const hasExt = (p) => /\.(jpe?g|png|webp|gif|avif)$/i.test(p || '');
function imgSrc(path, w = 480) {
  if (!path) return '';
  return hasExt(path) ? encodeURI(path) : `${path}-${w}.webp`;
}
function imgSrcset(path) {
  if (!path || hasExt(path)) return '';
  return `${path}-480.webp 480w, ${path}-960.webp 960w`;
}
function img(path, alt, { sizes = '(min-width: 1100px) 25vw, (min-width: 760px) 33vw, 50vw', eager = false, cls = '' } = {}) {
  const set = imgSrcset(path);
  return `<img src="${imgSrc(path)}"${set ? ` srcset="${set}" sizes="${sizes}"` : ''} alt="${esc(alt)}"`
    + ` width="480" height="600" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}

/* ---------- icons (inline SVG, no icon font needed) ---------- */
const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bag: '<path d="M5.5 8h13l-1 12.5h-11z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.3 4.4 5 4.6"/>',
  whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z"/><path d="M9 9.2c0 2.9 2.9 5.8 5.8 5.8l1-1.6-1.9-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-1.9z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
  truck: '<path d="M14 17V6H3v11h2"/><path d="M14 9h4l3 4v4h-2"/><path d="M9 17h6"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
};
const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ---------- catalogue helpers ---------- */
const ALL = Object.values(PRODUCTS).filter((p) => !p.hidden);
const BY_COLLECTION = {};
ALL.forEach((p) => (BY_COLLECTION[p.categoryLabel] ||= []).push(p));

const categoryById = (id) => CATEGORIES.find((c) => c.id === id);
const collectionTitle = (label) => COLLECTIONS[label]?.title || label.replace(/ Collection$/, '');

// "Pochette – Black" → "Black"
function colourName(p) {
  const parts = p.name.split(/\s+[–-]\s+|\s*–\s*/);
  return parts.length > 1 ? parts[parts.length - 1].trim() : '';
}

// lowest / highest price a product can have (sizes, options…)
function optionsRange(p) {
  let lo = p.price, hi = p.price, addLo = 0, addHi = 0;
  (p.options || []).forEach((o) => {
    const set = (o.choices || []).filter((c) => c.price !== undefined).map((c) => c.price);
    if (set.length) { lo = Math.min(...set); hi = Math.max(...set); }
    const adds = (o.choices || []).filter((c) => c.add !== undefined).map((c) => c.add);
    if (adds.length) { addLo += Math.min(...adds); addHi += Math.max(...adds); }
  });
  return [lo + addLo, hi + addHi];
}
function minPrice(p) {
  if (p.options) return optionsRange(p)[0];
  const prices = [p.price, ...Object.values(p.variantPricing || {})];
  return Math.min(...prices);
}
function maxPrice(p) {
  if (p.options) return optionsRange(p)[1];
  return Math.max(p.price, ...Object.values(p.variantPricing || {}));
}
function priceLabel(products) {
  const mins = products.map(minPrice);
  const maxes = products.map(maxPrice);
  const lo = Math.min(...mins);
  return Math.max(...maxes) > lo ? 'From ' + money(lo) : money(lo);
}

function swatchStyle(p) {
  if (p.swatchColors?.length) {
    const [a, b] = p.swatchColors;
    return `background: linear-gradient(135deg, ${a} 50%, ${b || a} 50%)`;
  }
  if (p.swatchColor) return `background: ${p.swatchColor}`;
  return `background-image: url('${imgSrc(p.image)}')`; // no colour given → tiny photo
}

function groupOf(p) {
  const cat = categoryById(p.category);
  return cat?.groups.find((g) => g.collections.includes(p.categoryLabel));
}

/* ---------- collection card (used on home + category pages) ---------- */
const MAX_CARD_SWATCHES = 5;

function collectionCard(label) {
  const items = BY_COLLECTION[label];
  if (!items?.length) return '';
  const first = items[0];
  const meta = COLLECTIONS[label] || {};
  const many = items.length > 1;
  const swatches = many || first.alwaysShowSwatch
    ? `<div class="swatches" role="group" aria-label="Colours">${items.slice(0, MAX_CARD_SWATCHES).map((p, i) => `
        <button type="button" class="swatch" style="${swatchStyle(p)}" data-id="${esc(p.id)}"
          aria-label="${esc(colourName(p) || p.name)}" aria-pressed="${i === 0}"></button>`).join('')}
        ${items.length > MAX_CARD_SWATCHES ? `<a class="swatch-more" href="${productUrl(first.id)}">+${items.length - MAX_CARD_SWATCHES}</a>` : ''}
      </div>`
    : '';
  const optLabel = (first.swatchLabel || 'colour').toLowerCase();
  const sub = first.cardNote ? esc(first.cardNote)
    : many ? `${esc(colourName(first))} · ${items.length} ${optLabel === 'colour' ? 'colours' : optLabel + 's'}` : 'Handmade · one design';
  const wa = categoryById(first.category)?.whatsappOnCards
    ? `<a class="card-wa" href="${waAsk(collectionTitle(label))}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>` : '';
  return `
    <article class="card" data-collection="${esc(label)}" id="c-${esc(slug(label))}">
      <a class="card-media" href="${productUrl(first.id)}">
        ${img(first.image, first.name)}
        ${meta.badge ? `<span class="badge">${esc(meta.badge)}</span>` : ''}
      </a>
      <a class="card-body" href="${productUrl(first.id)}">
        <h3 class="card-title">${esc(collectionTitle(label))}</h3>
        <p class="card-sub">${sub}</p>
        <p class="card-price">${priceLabel(items)}</p>
      </a>
      ${swatches}
      ${wa}
    </article>`;
}

const waLink = (text) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
const waAsk = (name) => waLink(`Hi Loopsy! I have a question about the ${name}`);

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// tapping a swatch on a card swaps the photo, colour name and link
document.addEventListener('click', (e) => {
  const sw = e.target.closest('.card .swatch');
  if (!sw) return;
  const card = sw.closest('.card');
  const p = PRODUCTS[sw.dataset.id];
  if (!p) return;
  $$('.swatch', card).forEach((b) => b.setAttribute('aria-pressed', b === sw));
  const im = $('.card-media img', card);
  im.src = imgSrc(p.image);
  if (imgSrcset(p.image)) im.srcset = imgSrcset(p.image); else im.removeAttribute('srcset');
  im.alt = p.name;
  const items = BY_COLLECTION[card.dataset.collection];
  if (!p.cardNote) $('.card-sub', card).textContent = `${colourName(p)} · ${items.length} ${(p.swatchLabel || 'colour').toLowerCase() === 'colour' ? 'colours' : (p.swatchLabel || '').toLowerCase() + 's'}`;
  $$('a', card).forEach((a) => { if (!a.classList.contains('swatch-more')) a.href = productUrl(p.id); });
});

/* ---------- header / footer / drawers ---------- */
function renderChrome() {
  const page = document.body.dataset.page;
  const cat = document.body.dataset.category;
  const navLink = (href, label, current) => `<a href="${href}"${current ? ' aria-current="page"' : ''}>${label}</a>`;

  $('#siteHeader').innerHTML = `
    <div class="wrap header-inner">
      <div class="header-left">
        <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-controls="menuDrawer" aria-expanded="false">${icon('menu')}</button>
        <nav class="main-nav" aria-label="Main">
          ${navLink('index.html', 'Home', page === 'home')}
          ${CATEGORIES.map((c) => navLink(c.page, c.shortName || c.name, cat === c.id)).join('')}
        </nav>
      </div>
      <a href="index.html" class="logo" aria-label="Loopsy home">
        <img src="img/site/logo-white.webp" alt="Loopsy" width="420" height="153">
      </a>
      <div class="header-right">
        <button class="icon-btn" id="searchBtn" aria-label="Search products">${icon('search')}</button>
        <button class="icon-btn" id="cartBtn" aria-label="Open bag" aria-controls="cartDrawer">${icon('bag')}<span class="cart-count" aria-hidden="true">0</span></button>
      </div>
    </div>`;

  const socials = `
    <a href="${SHOP.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
    <a href="${SHOP.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon('tiktok')}</a>
    <a href="https://wa.me/${SHOP.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('whatsapp')}</a>
    <a href="mailto:${SHOP.email}?subject=Order%20Inquiry" aria-label="Email">${icon('mail')}</a>`;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="overlay" id="overlay"></div>

    <aside class="drawer drawer-left" id="menuDrawer" aria-label="Menu" aria-hidden="true">
      <div class="drawer-head"><h2>Menu</h2><button class="icon-btn" data-close aria-label="Close menu">${icon('x')}</button></div>
      <nav class="drawer-body menu-links">
        <a href="index.html">Home</a>
        ${CATEGORIES.map((c) => c.groups.length > 1 ? `
          <details${cat === c.id ? ' open' : ''}>
            <summary>${c.name}${icon('down')}</summary>
            <div class="sub">
              <a href="${c.page}">Shop all ${c.name.toLowerCase()}</a>
              ${c.groups.map((g) => `<a href="${c.page}?filter=${g.id}">${g.name}</a>`).join('')}
            </div>
          </details>` : `<a href="${c.page}">${c.name}${icon('right')}</a>`).join('')}
        <a href="index.html#about">About us</a>
        <a href="index.html#contact">Contact us</a>
      </nav>
      <div class="menu-socials">${socials}</div>
    </aside>

    <aside class="drawer drawer-right" id="cartDrawer" aria-label="Your bag" aria-hidden="true">
      <div class="drawer-head"><h2>Your bag</h2><button class="icon-btn" data-close aria-label="Close bag">${icon('x')}</button></div>
      <div class="drawer-body" id="cartItems"></div>
      <div class="drawer-foot" id="cartFoot"></div>
    </aside>

    <div class="search-panel" id="searchPanel" role="dialog" aria-label="Search" aria-hidden="true">
      <div class="search-row">
        ${icon('search')}
        <label class="sr-only" for="searchInput">Search products</label>
        <input id="searchInput" type="search" placeholder="Search bags, colours, charms…" autocomplete="off" enterkeyhint="search">
        <button class="icon-btn" data-close aria-label="Close search">${icon('x')}</button>
      </div>
      <div class="search-results" id="searchResults"></div>
    </div>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>`);

  const footer = $('#siteFooter');
  if (footer) {
    footer.innerHTML = `
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="img/site/logo-white.webp" alt="Loopsy" width="420" height="153" loading="lazy">
            <p>Handmade crochet pieces designed with colour, care and creativity. Keep it looped.</p>
            <div class="footer-socials">${socials}</div>
          </div>
          <div class="footer-cols">
            <div class="footer-links"><h3>Shop</h3>${CATEGORIES.map((c) => `<a href="${c.page}">${c.shortName || c.name}</a>`).join('')}</div>
            <div class="footer-links"><h3>Loopsy</h3>
              <a href="index.html#about">About us</a><a href="index.html#contact">Contact</a>
              <a href="https://wa.me/${SHOP.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></div>
          </div>
          <div class="newsletter">
            <h3>Stay looped</h3>
            <p>New drops, new colours and handmade updates.</p>
            <form data-formspree="${SHOP.contactForm}" data-done="You're in! Welcome to the loop.">
              <label class="sr-only" for="nlEmail">Email address</label>
              <input class="field" id="nlEmail" type="email" name="email" placeholder="Email address" required autocomplete="email">
              <input type="hidden" name="_subject" value="New newsletter signup">
              <button class="btn" type="submit">Join</button>
            </form>
            <p class="form-msg"></p>
          </div>
        </div>
        <div class="footer-bottom">© ${new Date().getFullYear()} Loopsy. All rights reserved.</div>
      </div>`;
  }
}

/* open / close panels */
let openPanel = null;
let lastFocus = null;
function open(id) {
  close();
  const el = document.getElementById(id);
  lastFocus = document.activeElement;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  $('#overlay').classList.add('open');
  document.body.classList.add('locked');
  openPanel = el;
  if (id === 'menuDrawer') $('#menuBtn')?.setAttribute('aria-expanded', 'true');
  setTimeout(() => (el.querySelector('input, [data-close]') || el).focus({ preventScroll: true }), 50);
}
function close() {
  if (!openPanel) return;
  openPanel.classList.remove('open');
  openPanel.setAttribute('aria-hidden', 'true');
  $('#overlay').classList.remove('open');
  document.body.classList.remove('locked');
  $('#menuBtn')?.setAttribute('aria-expanded', 'false');
  openPanel = null;
  lastFocus?.focus?.({ preventScroll: true });
}

function wireChrome() {
  $('#menuBtn').addEventListener('click', () => open('menuDrawer'));
  $('#cartBtn').addEventListener('click', () => open('cartDrawer'));
  $('#searchBtn').addEventListener('click', () => { open('searchPanel'); runSearch(''); });
  $('#overlay').addEventListener('click', close);
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
    // close the menu when following an in-page link (e.g. #about)
    if (e.target.closest('#menuDrawer a')) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  $('#searchInput').addEventListener('input', (e) => runSearch(e.target.value));
}

/* ---------- search ---------- */
function runSearch(q) {
  const box = $('#searchResults');
  const query = q.trim().toLowerCase();
  if (!query) {
    box.innerHTML = `<p class="search-empty">Popular right now</p>
      <div class="search-suggest">${['Hobo', 'Cleo', 'Duoé', 'AirPods', 'Charm', 'Sleeve', 'Pink', 'Olive']
        .map((s) => `<button class="chip" type="button" data-q="${s}">${s}</button>`).join('')}</div>`;
    $$('[data-q]', box).forEach((b) => b.addEventListener('click', () => {
      $('#searchInput').value = b.dataset.q;
      runSearch(b.dataset.q);
    }));
    return;
  }
  const words = query.normalize('NFD').replace(/[̀-ͯ]/g, '').split(/\s+/);
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hits = ALL.filter((p) => {
    const hay = norm(`${p.name} ${p.categoryLabel} ${categoryById(p.category)?.name} ${groupOf(p)?.name || ''}`);
    return words.every((w) => hay.includes(w));
  }).slice(0, 30);
  box.innerHTML = hits.length
    ? hits.map((p) => `
      <a class="search-hit" href="${productUrl(p.id)}">
        <img src="${imgSrc(p.image)}" alt="" loading="lazy" width="52" height="64">
        <div><strong>${esc(p.name)}</strong><span>${esc(collectionTitle(p.categoryLabel))} · ${priceLabel([p])}</span></div>
      </a>`).join('')
    : `<p class="search-empty">No products match “${esc(q)}”. Try a colour like “pink”, or a name like “Kai”.</p>`;
}

/* ---------- cart (same storage key as the old site, so carts carry over) ---------- */
const CART_KEY = 'loopsy-cart';
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
}
function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* private mode */ }
  renderCart();
  document.dispatchEvent(new CustomEvent('cart:change'));
}
const cartTotal = (cart = getCart()) => cart.reduce((s, i) => s + i.price * i.qty, 0);
const cartCount = (cart = getCart()) => cart.reduce((s, i) => s + i.qty, 0);

function addToCart(product, { qty = 1, variant = '', note = '', price = product.price, image = product.image } = {}) {
  const cartKey = product.id + (variant ? '::' + variant : '') + (note ? '::' + note : '');
  const cart = getCart();
  const line = cart.find((i) => i.cartKey === cartKey);
  if (line) line.qty += qty;
  else cart.push({
    cartKey, id: product.id, name: variant ? `${product.name} (${variant})` : product.name,
    variant, note, price, currency: '$', image, qty,
  });
  saveCart(cart);
  const badge = $('.cart-count');
  badge?.classList.remove('bump'); void badge?.offsetWidth; badge?.classList.add('bump');
}

function setQty(cartKey, qty) {
  let cart = getCart();
  if (qty <= 0) cart = cart.filter((i) => i.cartKey !== cartKey);
  else { const l = cart.find((i) => i.cartKey === cartKey); if (l) l.qty = qty; }
  saveCart(cart);
}

// image for a cart line: prefer current product data (old carts stored old paths)
const lineImage = (item) => (item.image && !hasExt(item.image) ? item.image : PRODUCTS[item.id]?.image || item.image);

function renderCart() {
  const cart = getCart();
  const n = cartCount(cart);
  $$('.cart-count').forEach((b) => { b.textContent = n; b.classList.toggle('show', n > 0); });
  $('#cartBtn')?.setAttribute('aria-label', `Open bag, ${n} item${n === 1 ? '' : 's'}`);
  const box = $('#cartItems');
  if (!box) return;
  if (!cart.length) {
    box.innerHTML = `<div class="empty-state">${icon('bag')}<p>Your bag is empty.</p><a class="btn" href="bags.html">Start shopping</a></div>`;
    $('#cartFoot').innerHTML = '';
    return;
  }
  box.innerHTML = cart.map((i) => `
    <div class="cart-line">
      <a href="${productUrl(i.id)}"><img src="${imgSrc(lineImage(i))}" alt="" loading="lazy" width="72" height="90"></a>
      <div>
        <p class="cart-line-name">${esc(PRODUCTS[i.id]?.name || i.name)}</p>
        ${i.variant ? `<p class="cart-line-meta">${esc(i.variant)}</p>` : ''}
        ${i.note ? `<p class="cart-line-meta">${esc(i.note)}</p>` : ''}
        <p class="cart-line-price">${money(i.price * i.qty)}</p>
        <div class="qty small">
          <button type="button" data-qty="${esc(i.cartKey)}" data-n="${i.qty - 1}" aria-label="Decrease quantity">${icon('minus')}</button>
          <span>${i.qty}</span>
          <button type="button" data-qty="${esc(i.cartKey)}" data-n="${i.qty + 1}" aria-label="Increase quantity">${icon('plus')}</button>
        </div>
      </div>
      <button class="cart-line-remove" type="button" data-qty="${esc(i.cartKey)}" data-n="0" aria-label="Remove ${esc(i.name)}">${icon('x')}</button>
    </div>`).join('');
  $('#cartFoot').innerHTML = `
    <div class="drawer-total"><span>Subtotal</span><strong>${money(cartTotal(cart))}</strong></div>
    <p class="drawer-note">Delivery calculated at checkout · Cash on delivery or Whish</p>
    <a class="btn btn-block" href="checkout.html">Checkout ${icon('arrow')}</a>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-qty]');
  if (b) setQty(b.dataset.qty, Number(b.dataset.n));
});
// keep the bag in sync if it changes in another tab
window.addEventListener('storage', (e) => { if (e.key === CART_KEY) renderCart(); });

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---------- Formspree forms (contact + newsletter) ---------- */
document.addEventListener('submit', async (e) => {
  const form = e.target.closest('form[data-formspree]');
  if (!form) return;
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const msg = form.parentElement.querySelector('.form-msg');
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending…';
  try {
    const res = await fetch(form.dataset.formspree, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.hidden = true;
    msg.textContent = '✓ ' + form.dataset.done;
    msg.classList.add('show');
  } catch {
    btn.disabled = false;
    btn.textContent = label;
    msg.textContent = 'Something went wrong — please try again, or message us on WhatsApp.';
    msg.classList.add('show');
  }
});

/* ---------- HOME PAGE ---------- */
function initHome() {
  $('#catGrid').innerHTML = CATEGORIES.map((c) => `
    <a class="cat-tile" href="${c.page}">
      <div class="cat-img"><img src="${c.cover}" alt="" loading="lazy" width="600" height="600"></div>
      <span>${c.shortName || c.name}${icon('arrow')}</span>
    </a>`).join('');
  $('#featured').innerHTML = FEATURED.map(collectionCard).join('');

  // hero: dots + gentle autoplay on phones
  const track = $('.hero-track');
  const slides = $$('.hero-slide', track);
  const dots = $('.hero-dots');
  if (track && dots && slides.length > 1) {
    dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}"${i ? '' : ' class="active"'}></button>`).join('');
    const go = (i) => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    $$('button', dots).forEach((b, i) => b.addEventListener('click', () => go(i)));
    let idx = 0;
    track.addEventListener('scroll', () => {
      idx = Math.round(track.scrollLeft / track.clientWidth);
      $$('button', dots).forEach((b, i) => b.classList.toggle('active', i === idx));
    }, { passive: true });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = !reduce && setInterval(() => {
      if (getComputedStyle(dots).display === 'none' || document.hidden) return;
      go((idx + 1) % slides.length);
    }, 5000);
    track.addEventListener('pointerdown', () => clearInterval(timer), { once: true });
  }
}

/* ---------- CATEGORY (SHOP) PAGE ---------- */
function initShop() {
  const cat = categoryById(document.body.dataset.category);
  document.title = `${cat.name} – Loopsy`;
  const params = new URLSearchParams(location.search);
  let filter = params.get('filter') || document.body.dataset.filter || 'all';
  if (filter !== 'all' && !cat.groups.some((g) => g.id === filter)) filter = 'all';

  $('#pageHead').innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>${esc(cat.name)}</span></nav>
    <h1 class="page-title">${esc(cat.name)}</h1>
    <p class="page-blurb">${esc(cat.blurb)}</p>`;

  const chipsEl = $('#chips');
  if (cat.groups.length > 1) {
    chipsEl.innerHTML = [{ id: 'all', name: 'All' }, ...cat.groups]
      .map((g) => `<button class="chip" type="button" data-filter="${g.id}" aria-pressed="${g.id === filter}">${esc(g.name)}</button>`).join('');
    chipsEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      filter = b.dataset.filter;
      $$('.chip', chipsEl).forEach((c) => c.setAttribute('aria-pressed', c === b));
      const url = new URL(location.href);
      if (filter === 'all') url.searchParams.delete('filter'); else url.searchParams.set('filter', filter);
      history.replaceState(null, '', url);
      draw();
      b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      window.scrollTo({ top: $('#shopList').offsetTop - 140, behavior: 'smooth' });
    });
  } else {
    $('.shop-toolbar').hidden = true;
  }

  function draw() {
    const groups = filter === 'all' ? cat.groups : cat.groups.filter((g) => g.id === filter);
    const showTitles = groups.length > 1;
    $('#shopList').innerHTML = groups.map((g) => {
      const n = g.collections.reduce((s, l) => s + (BY_COLLECTION[l]?.length || 0), 0);
      return `
        ${showTitles ? `<h2 class="group-title">${esc(g.name)}</h2>` : `<p class="count-note">${n} pieces in ${g.collections.length} collection${g.collections.length > 1 ? 's' : ''}</p>`}
        <div class="grid">${g.collections.map(collectionCard).join('')}</div>`;
    }).join('');
  }
  draw();

  $('#otherCats').innerHTML = CATEGORIES.filter((c) => c.id !== cat.id)
    .map((c) => `<a class="chip" href="${c.page}">${esc(c.shortName || c.name)}</a>`).join('');

  // old links like bags.html#c-donut-collection scroll to that card
  if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 60);
}

// wide product photos (e.g. AirPods on white) are shown whole instead of cropped
document.addEventListener('load', (e) => {
  const im = e.target;
  if (im.tagName === 'IMG' && im.closest('.card-media, .pd-track, .cart-line, .search-hit, .summary-line')) {
    im.classList.toggle('wide', im.naturalWidth > im.naturalHeight * 1.1);
  }
}, true);

/* ---------- welcome popup (first visit only) ---------- */
function initWelcomePopup() {
  const W = typeof WELCOME_POPUP !== 'undefined' && WELCOME_POPUP;
  if (!W || !W.show || document.body.dataset.page === 'checkout') return;
  const KEY = 'loopsy-welcome-seen';
  try { if (localStorage.getItem(KEY)) return; } catch { return; }

  setTimeout(() => {
    try { localStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    document.body.insertAdjacentHTML('beforeend', `
      <div class="promo" id="promo" role="dialog" aria-modal="true" aria-labelledby="promoTitle">
        <div class="promo-card" tabindex="-1">
          <button class="promo-close" type="button" aria-label="Close">${icon('x')}</button>
          <div class="promo-media">
            <img src="${W.image}-480.webp" srcset="${W.image}-480.webp 480w, ${W.image}-900.webp 900w" sizes="(min-width: 600px) 420px, 92vw" alt="">
            <div class="promo-text">
              <p class="promo-eyebrow">${esc(W.eyebrow)}</p>
              <p class="promo-title" id="promoTitle">${esc(W.title)}</p>
              ${W.text ? `<p class="promo-sub">${esc(W.text)}</p>` : ''}
              <button class="promo-code" type="button" id="promoCopy" aria-label="Copy code ${esc(W.code)}">
                <strong>${esc(W.code)}</strong><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>
              </button>
            </div>
          </div>
          <div class="promo-foot">
            <p>Tap the code to copy it. ${esc(W.note)}</p>
            <button class="btn btn-block" type="button" id="promoShop">Copy code &amp; shop</button>
            <button class="promo-later" type="button" data-promo-close>Maybe later</button>
          </div>
        </div>
      </div>`);
    const box = $('#promo');
    document.body.classList.add('locked');
    requestAnimationFrame(() => box.classList.add('open'));
    const closePromo = () => {
      box.classList.remove('open');
      document.body.classList.remove('locked');
      setTimeout(() => box.remove(), 300);
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => { if (e.key === 'Escape') closePromo(); };
    document.addEventListener('keydown', onKey);
    const copy = async () => {
      try { await navigator.clipboard.writeText(W.code); } catch { /* clipboard blocked: code is still visible */ }
      try { localStorage.setItem('loopsy-code-suggest', W.code); } catch { /* ignore */ } // pre-fills checkout
      $('#promoCopy strong').textContent = 'Copied!';
      setTimeout(() => { const s = $('#promoCopy strong'); if (s) s.textContent = W.code; }, 1500);
    };
    $('#promoCopy').addEventListener('click', copy);
    $('#promoShop').addEventListener('click', async () => { await copy(); setTimeout(closePromo, 450); });
    $('.promo-close', box).addEventListener('click', closePromo);
    $('[data-promo-close]', box).addEventListener('click', closePromo);
    box.addEventListener('click', (e) => { if (e.target === box) closePromo(); });
    $('.promo-card', box).focus({ preventScroll: true });
  }, 1800);
}

/* ---------- boot ---------- */
renderChrome();
wireChrome();
renderCart();
const PAGE_INIT = { home: initHome, shop: initShop };
PAGE_INIT[document.body.dataset.page]?.();
initWelcomePopup();
