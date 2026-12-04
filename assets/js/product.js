// =====================================================================
//  LOOPSY – product.js  (product.html?id=<product id>)
// =====================================================================
(function () {
  const root = $('#pd');
  let product = null;
  let qty = 1;
  let chosen = []; // chosen[groupIndex] = { label, value }
  let barObserver = null;
  let picks = {}; // configurable products: { optionId: choice }

  function siblings(p) {
    return BY_COLLECTION[p.categoryLabel] || [p];
  }

  // options for a variant group (Size depends on the chosen Device for sleeves)
  function optionsFor(p, gi) {
    const g = p.variantGroups[gi];
    if (g.label === 'Size' && p.sizeOptions) {
      const dev = chosen[0]?.value;
      return dev ? p.sizeOptions[dev] || [] : [];
    }
    return g.options;
  }

  function currentPrice(p) {
    if (!p.variantPricing) return p.price;
    const key = p.variantGroups.length === 1 ? chosen[0]?.value : `${chosen[0]?.value},${chosen[1]?.value}`;
    return p.variantPricing[key] ?? p.price;
  }

  function priceText(p) {
    const price = currentPrice(p);
    const complete = !p.variantGroups || p.variantGroups.every((_, i) => chosen[i]);
    if (p.variantPricing && !complete) return priceLabel([p]);
    return money(price);
  }

  function render(id, { replace = true } = {}) {
    const p = PRODUCTS[id];
    if (!p || p.hidden) {
      root.innerHTML = `<div class="notfound"><h1>Product not found</h1><p>This piece may have sold out or moved.</p><a class="btn" href="index.html">Back to the shop</a></div>`;
      $('#related').innerHTML = '';
      return;
    }
    product = p;
    qty = 1;
    chosen = [];
    picks = {};
    if (p.options) { renderConfigurable(p, replace); return; }
    const cat = categoryById(p.category);
    const group = groupOf(p);
    const sibs = siblings(p);
    const photos = p.images?.length ? p.images : [p.image];

    document.title = `${p.name} – Loopsy`;
    $('meta[name="description"]')?.setAttribute('content', `${p.name} – handmade crochet by Loopsy. ${p.description?.[0] || ''}`);
    if (replace) history.replaceState({ id }, '', productUrl(id));

    root.innerHTML = `
      <div class="pd-gallery">
        <div class="pd-track" id="pdTrack" tabindex="0" aria-label="Product photos">
          ${photos.map((src, i) => `<figure>${img(src, `${p.name} – photo ${i + 1}`, { sizes: '(min-width: 900px) 55vw, 100vw', eager: i === 0 })}</figure>`).join('')}
        </div>
        ${photos.length > 1 ? `
          <div class="pd-dots" aria-hidden="true">${photos.map((_, i) => `<i${i ? '' : ' class="active"'}></i>`).join('')}</div>
          <button class="pd-arrow prev" type="button" aria-label="Previous photo" hidden>${icon('left')}</button>
          <button class="pd-arrow next" type="button" aria-label="Next photo">${icon('right')}</button>
          <div class="pd-thumbs">${photos.map((src, i) => `<button type="button" data-i="${i}" aria-label="Photo ${i + 1}" aria-current="${i === 0}"><img src="${imgSrc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>

      <div class="pd-info">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span aria-hidden="true">/</span>
          <a href="${cat.page}">${esc(cat.shortName || cat.name)}</a>
          ${cat.groups.length > 1 && group ? `<span aria-hidden="true">/</span><a href="${cat.page}?filter=${group.id}">${esc(group.name)}</a>` : ''}
        </nav>
        <h1 class="pd-title">${esc(p.name)}</h1>
        <p class="pd-price" id="pdPrice">${priceText(p)}</p>
        <p class="pd-handmade">Handmade · every piece is unique</p>

        ${sibs.length > 1 || p.alwaysShowSwatch ? `
          <div class="pd-block">
            <p class="pd-label">${esc(p.swatchLabel || 'Colour')}: <span>${esc(colourName(p) || p.name)}</span></p>
            <div class="swatches" role="group" aria-label="Choose colour">
              ${sibs.map((s) => `<button type="button" class="swatch" style="${swatchStyle(s)}" data-colour="${esc(s.id)}"
                aria-label="${esc(colourName(s) || s.name)}" aria-pressed="${s.id === p.id}"></button>`).join('')}
            </div>
          </div>` : ''}

        <div id="pdVariants"></div>
        ${p.note ? `<div class="pd-note">${icon('heart')}<span>${esc(p.note)}</span></div>` : ''}

        ${p.requestColor ? `
          <div class="pd-block">
            <label class="pd-label" for="pdRequest">Want another colour? <span>(optional)</span></label>
            <input class="field" id="pdRequest" type="text" maxlength="80" placeholder="Type the colour you'd love this in">
          </div>` : ''}

        <div class="pd-buy" id="pdBuy">
          <div class="qty" aria-label="Quantity">
            <button type="button" id="qtyMinus" aria-label="Decrease quantity">${icon('minus')}</button>
            <span id="qtyNum" aria-live="polite">1</span>
            <button type="button" id="qtyPlus" aria-label="Increase quantity">${icon('plus')}</button>
          </div>
          <button class="btn" type="button" id="addBtn">${icon('bag')} Add to bag</button>
        </div>

        <div class="pd-help">${icon('whatsapp')}<span>Questions, custom colours or sizes? <a href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(`Hi Loopsy! I have a question about ${p.name}`)}" target="_blank" rel="noopener">Message us on WhatsApp</a></span></div>

        <div class="pd-details">
          <details open><summary>Details${icon('down')}</summary>
            <ul>${(p.description || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>
          <details><summary>Delivery & payment${icon('down')}</summary>
            <p>We deliver all over Lebanon: ${Object.values(DELIVERY_FEES).map((d) => `${d.label} ${money(d.fee)}`).join(' · ')}.<br>
            Pay with cash on delivery or Whish Money. We'll be in touch to confirm your order.</p></details>
        </div>
      </div>`;

    renderVariants();
    wireGallery(photos.length);
    wireBuy();
    renderBuyBar();
    renderRelated(p);
  }

  function renderVariants() {
    const p = product;
    const box = $('#pdVariants');
    if (!p.variantGroups?.length) { box.innerHTML = ''; return; }
    box.innerHTML = p.variantGroups.map((g, gi) => {
      const opts = optionsFor(p, gi);
      return `
        <div class="pd-block" data-group="${gi}">
          <p class="pd-label">${esc(g.label)}${chosen[gi] ? `: <span>${esc(chosen[gi].label)}</span>` : ''}</p>
          ${opts.length
            ? `<div class="opt-btns" role="group" aria-label="${esc(g.label)}">${opts.map((o) => `
                <button type="button" class="opt-btn" data-gi="${gi}" data-value="${esc(o.value)}" data-label="${esc(o.label)}"
                  aria-pressed="${chosen[gi]?.value === o.value}">${esc(o.label)}${pricedOption(gi, o)}</button>`).join('')}</div>`
            : `<p class="opt-hint">Choose a ${esc(p.variantGroups[0].label.toLowerCase())} first</p>`}
          <p class="opt-error">Please choose a ${esc(g.label.toLowerCase())}</p>
        </div>`;
    }).join('');
  }

  // show the price next to a size when sizes cost different amounts
  function pricedOption(gi, o) {
    const p = product;
    if (!p.variantPricing) return '';
    const key = p.variantGroups.length === 1 ? o.value : gi === 1 ? `${chosen[0]?.value},${o.value}` : null;
    const price = key && p.variantPricing[key];
    return price !== undefined && price !== null && key ? ` · ${money(price)}` : '';
  }

  function wireGallery(count) {
    const track = $('#pdTrack');
    if (count < 2) return;
    const dots = $$('.pd-dots i');
    const thumbs = $$('.pd-thumbs button');
    const prev = $('.pd-arrow.prev');
    const next = $('.pd-arrow.next');
    const go = (i) => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    let idx = 0;
    track.addEventListener('scroll', () => {
      idx = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      thumbs.forEach((t, i) => t.setAttribute('aria-current', i === idx));
      prev.hidden = idx === 0;
      next.hidden = idx === count - 1;
    }, { passive: true });
    thumbs.forEach((t) => t.addEventListener('click', () => go(Number(t.dataset.i))));
    prev.addEventListener('click', () => go(idx - 1));
    next.addEventListener('click', () => go(idx + 1));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(Math.min(idx + 1, count - 1));
      if (e.key === 'ArrowLeft') go(Math.max(idx - 1, 0));
    });
  }

  function wireBuy() {
    $('#qtyMinus').addEventListener('click', () => { qty = Math.max(1, qty - 1); $('#qtyNum').textContent = qty; });
    $('#qtyPlus').addEventListener('click', () => { qty = Math.min(20, qty + 1); $('#qtyNum').textContent = qty; });
    $('#addBtn').addEventListener('click', add);
  }

  function add() {
    const p = product;
    if (p.options) { addConfigurable(); return; }
    // every required option must be chosen
    for (let gi = 0; gi < (p.variantGroups?.length || 0); gi++) {
      if (p.variantGroups[gi].required && !chosen[gi]) {
        const block = $(`#pdVariants [data-group="${gi}"]`);
        block.classList.remove('invalid'); void block.offsetWidth; block.classList.add('invalid');
        block.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    const variant = chosen.filter(Boolean).map((c) => c.label).join(', ');
    const req = $('#pdRequest')?.value.trim();
    addToCart(p, { qty, variant, note: req ? `Requested colour: ${req}` : '', price: currentPrice(p) });

    $$('#addBtn, #barAdd').forEach((b) => {
      b.classList.add('added');
      b.innerHTML = `${icon('check')} Added`;
    });
    setTimeout(() => $$('#addBtn, #barAdd').forEach((b) => {
      b.classList.remove('added');
      b.innerHTML = b.id === 'addBtn' ? `${icon('bag')} Add to bag` : 'Add to bag';
    }), 1600);
    qty = 1;
    $('#qtyNum').textContent = 1;
    setTimeout(() => open('cartDrawer'), 450);
  }

  // clicks inside the product area: colours and options
  root.addEventListener('click', (e) => {
    if (product?.options) { configClick(e); return; }
    const sw = e.target.closest('[data-colour]');
    if (sw && sw.dataset.colour !== product.id) {
      const y = window.scrollY;
      render(sw.dataset.colour);
      window.scrollTo({ top: y }); // stay where you are when changing colour
      return;
    }
    const opt = e.target.closest('.opt-btn');
    if (opt) {
      const gi = Number(opt.dataset.gi);
      chosen[gi] = { label: opt.dataset.label, value: opt.dataset.value };
      if (gi === 0 && product.sizeOptions) chosen.length = 1; // device changed → choose size again
      renderVariants();
      $('#pdPrice').textContent = priceText(product);
      renderBuyBar();
    }
  });

  /* sticky bar on phones once the main button scrolls out of view */
  function renderBuyBar() {
    let bar = $('#buyBar');
    if (!bar) {
      document.body.insertAdjacentHTML('beforeend', `
        <div class="buy-bar" id="buyBar" aria-hidden="true">
          <div class="buy-bar-info"><strong id="barName"></strong><span id="barPrice"></span></div>
          <button class="btn" type="button" id="barAdd">Add to bag</button>
        </div>`);
      bar = $('#buyBar');
      $('#barAdd').addEventListener('click', add);
      barObserver = new IntersectionObserver(([entry]) => {
        bar.classList.toggle('show', !entry.isIntersecting);
        bar.setAttribute('aria-hidden', String(entry.isIntersecting));
      });
    }
    barObserver.disconnect();
    barObserver.observe($('#pdBuy')); // the in-page buttons are re-created on colour change
    $('#barName').textContent = product.name;
    $('#barPrice').textContent = product.options ? configPriceText(product) : priceText(product);
  }

  function renderRelated(p) {
    const cat = categoryById(p.category);
    const labels = cat.groups.flatMap((g) => g.collections).filter((l) => l !== p.categoryLabel);
    // a few collections from the same category, starting after this one
    const start = Math.max(0, cat.groups.flatMap((g) => g.collections).indexOf(p.categoryLabel));
    const pick = [...labels.slice(start), ...labels.slice(0, start)].slice(0, 8);
    $('#related').innerHTML = pick.length ? `
      <div class="section-head"><h2 class="section-title">More ${esc((cat.shortName || cat.name).toLowerCase())}</h2>
        <a class="section-link" href="${cat.page}">See all</a></div>
      <div class="rail">${pick.map(collectionCard).join('')}</div>` : '';
  }

  /* =============== LOOPSY HOME: products with options =============== */
  const visible = (o) => !o.showIf || Object.entries(o.showIf).every(([k, v]) => picks[k]?.label === v);
  const optLabel = (o) => (o.labelIf && Object.entries(o.labelIf).every(([k, v]) => k === 'label' || picks[k]?.label === v) ? o.labelIf.label : o.label);

  function configPrice(p) {
    let price = p.price;
    p.options.forEach((o) => { const c = picks[o.id]; if (c && visible(o) && c.price !== undefined) price = c.price; });
    p.options.forEach((o) => { const c = picks[o.id]; if (c && visible(o) && c.add) price += c.add; });
    return price;
  }
  const configComplete = (p) => p.options.filter(visible).every((o) => picks[o.id] || (o.type === 'colour' && $('#pdPref')?.value.trim()));
  const configPriceText = (p) => {
    const priced = p.options.filter((o) => o.choices?.some((c) => c.price !== undefined || c.add !== undefined));
    return priced.every((o) => picks[o.id]) ? money(configPrice(p)) : priceLabel([p]);
  };
  const previewShape = (p) => p.options.map((o) => picks[o.id]?.preview).find(Boolean) || p.preview || 'circle';
  const currentImage = (p) => p.options.map((o) => picks[o.id]?.image).find(Boolean) || p.image;

  // small drawing of the product in the chosen colour(s)
  function previewSVG(shape, main = '#e9e1d8', rim) {
    rim = rim || main;
    const shade = 'fill="#000" opacity=".10"';
    const lines = (x1, x2, ys) => ys.map((y) => `<path d="M${x1} ${y}H${x2}" stroke="#000" stroke-opacity=".08" stroke-width="3"/>`).join('');
    const S = {
      circle: `<ellipse cx="40" cy="20" rx="32" ry="9" fill="${rim}"/><ellipse cx="40" cy="20" rx="26" ry="6" ${shade}/>
        <path d="M8 20v22c0 6 14 11 32 11s32-5 32-11V20c0 6-14 11-32 11S8 26 8 20z" fill="${main}"/>${lines(10, 70, [38, 46])}`,
      square: `<path d="M14 18l10-8h40l-10 8z" fill="${rim}"/><rect x="14" y="18" width="40" height="36" rx="4" fill="${main}"/>
        <path d="M54 18l10-8v34l-10 10z" fill="${main}"/><path d="M54 18l10-8v34l-10 10z" ${shade}/>${lines(16, 52, [32, 42])}`,
      rectangle: `<path d="M6 24l10-8h58l-10 8z" fill="${rim}"/><rect x="6" y="24" width="58" height="26" rx="4" fill="${main}"/>
        <path d="M64 24l10-8v24l-10 10z" fill="${main}"/><path d="M64 24l10-8v24l-10 10z" ${shade}/>${lines(8, 62, [36, 43])}`,
      heart: `<path d="M40 56C18 42 8 32 8 21 8 12 15 6 23 6c7 0 12 4 17 10 5-6 10-10 17-10 8 0 15 6 15 15 0 11-10 21-32 35z" fill="${main}"/>
        <path d="M40 56C18 42 8 32 8 21 8 12 15 6 23 6c7 0 12 4 17 10 5-6 10-10 17-10 8 0 15 6 15 15 0 11-10 21-32 35z" fill="none" stroke="${rim}" stroke-width="5"/>
        <path d="M40 44C27 35 20 29 20 22c0-4 3-7 7-7s8 3 13 8c5-5 9-8 13-8s7 3 7 7c0 7-7 13-20 22z" ${shade}/>`,
      tria: `<path d="M27 26C27 8 53 8 53 26" fill="none" stroke="${main}" stroke-width="5" stroke-linecap="round"/>
        <path d="M14 28h52l-6 26H20z" fill="${main}"/>
        <path d="M14 28l26 13 26-13" fill="none" stroke="${rim}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M20 54l20-13 20 13" fill="none" stroke="${rim}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M14 28h52l-6 26H20z" ${shade}/>`,
      desk: `<ellipse cx="24" cy="50" rx="20" ry="6" fill="${main}"/><ellipse cx="24" cy="50" rx="20" ry="6" fill="none" stroke="${rim}" stroke-width="3"/>
        <ellipse cx="56" cy="16" rx="16" ry="5" fill="${rim}"/><ellipse cx="56" cy="16" rx="12" ry="3.4" ${shade}/>
        <path d="M40 16v30c0 3 7 6 16 6s16-3 16-6V16c0 3-7 6-16 6s-16-3-16-6z" fill="${main}"/>${lines(42, 70, [30, 38])}`,
    };
    return `<svg viewBox="0 0 80 60" role="img" aria-label="Colour preview">${S[shape] || S.circle}</svg>`;
  }

  function renderConfigurable(p, replace) {
    const cat = categoryById(p.category);
    const group = groupOf(p);
    // sensible defaults: first shape/style choice so photo + preview make sense
    p.options.forEach((o) => { if (['shape', 'style'].includes(o.id)) picks[o.id] = o.choices[0]; });
    document.title = `${p.name} – Loopsy`;
    if (replace) history.replaceState({ id: p.id }, '', productUrl(p.id));

    root.innerHTML = `
      <div class="pd-gallery"></div>
      <div class="pd-info">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span aria-hidden="true">/</span>
          <a href="${cat.page}">${esc(cat.shortName || cat.name)}</a>
          ${cat.groups.length > 1 && group ? `<span aria-hidden="true">/</span><a href="${cat.page}?filter=${group.id}">${esc(group.name)}</a>` : ''}
        </nav>
        <h1 class="pd-title">${esc(p.name)}</h1>
        <p class="pd-price" id="pdPrice"></p>
        <p class="pd-handmade">Handmade to your choice · every piece is unique</p>
        <div id="pdOptions"></div>
        <div class="pd-buy" id="pdBuy">
          <div class="qty" aria-label="Quantity">
            <button type="button" id="qtyMinus" aria-label="Decrease quantity">${icon('minus')}</button>
            <span id="qtyNum" aria-live="polite">1</span>
            <button type="button" id="qtyPlus" aria-label="Increase quantity">${icon('plus')}</button>
          </div>
          <button class="btn" type="button" id="addBtn">${icon('bag')} Add to bag</button>
        </div>
        <div class="pd-help">${icon('whatsapp')}<span>Questions or a special request? <a href="${waAsk(p.name)}" target="_blank" rel="noopener">Ask us on WhatsApp</a></span></div>
        <div class="pd-details">
          <details open><summary>Details${icon('down')}</summary>
            <ul>${(p.description || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>
          <details><summary>Delivery & payment${icon('down')}</summary>
            <p>We deliver all over Lebanon: ${Object.values(DELIVERY_FEES).map((d) => `${d.label} ${money(d.fee)}`).join(' · ')}.<br>
            Pay with cash on delivery or Whish Money. We'll be in touch to confirm your order.</p></details>
        </div>
      </div>`;
    drawGallery(p);
    drawOptions(p);
    wireBuy();
    renderBuyBar();
    renderRelated(p);
  }

  function drawGallery(p) {
    const shapeImg = p.options.map((o) => picks[o.id]?.image).find(Boolean);
    const photos = shapeImg ? [shapeImg] : (p.images?.length ? p.images : [p.image]);
    $('.pd-gallery', root).innerHTML = `
      <div class="pd-track" id="pdTrack" tabindex="0" aria-label="Product photos">
        ${photos.map((src, i) => `<figure>${img(src, `${p.name} – photo ${i + 1}`, { sizes: '(min-width: 900px) 55vw, 100vw', eager: i === 0 })}</figure>`).join('')}
      </div>
      ${photos.length > 1 ? `
        <div class="pd-dots" aria-hidden="true">${photos.map((_, i) => `<i${i ? '' : ' class="active"'}></i>`).join('')}</div>
        <button class="pd-arrow prev" type="button" aria-label="Previous photo" hidden>${icon('left')}</button>
        <button class="pd-arrow next" type="button" aria-label="Next photo">${icon('right')}</button>
        <div class="pd-thumbs">${photos.map((src, i) => `<button type="button" data-i="${i}" aria-label="Photo ${i + 1}" aria-current="${i === 0}"><img src="${imgSrc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`;
    wireGallery(photos.length);
  }

  function drawOptions(p) {
    const pref = $('#pdPref')?.value || '';
    $('#pdOptions').innerHTML = p.options.filter(visible).map((o) => {
      const head = `<p class="pd-label">${esc(optLabel(o))}${picks[o.id] ? `: <span>${esc(picks[o.id].label)}</span>` : ''}</p>`;
      const err = `<p class="opt-error">Please choose ${o.type === 'colour' ? 'a colour (or write your preference)' : 'an option'}</p>`;
      if (o.type === 'colour') {
        const isMain = o.id === 'colour';
        const rows = [...new Set(YARN_COLOURS.map((c) => c.group))].map((g) => `
          <div class="palette-row"><span>${esc(g)}</span>${YARN_COLOURS.filter((c) => c.group === g).map((c) => `
            <button type="button" class="swatch" style="background:${c.hex}" data-opt="${o.id}" data-colour-name="${esc(c.name)}"
              aria-label="${esc(c.name)}${c.soldOut ? ' (sold out)' : ''}" aria-pressed="${picks[o.id]?.label === c.name}"${c.soldOut ? ' disabled' : ''}></button>`).join('')}
          </div>`).join('');
        const main = picks.colour?.hex;
        const rimOpt = p.options.find((x) => x.id === 'rim');
        const rim = rimOpt && visible(rimOpt) ? picks.rim?.hex : undefined;
        return `<div class="pd-block" data-opt-block="${o.id}">
          ${isMain ? `<div class="colour-head">${previewSVG(previewShape(p), main, rim)}<div>${head}<p class="opt-hint">Tap a colour to preview it</p></div></div>` : head}
          ${rows}
          ${isMain ? `<input class="field pref" id="pdPref" maxlength="120" placeholder="Prefer another colour or a mix? Write it here" value="${esc(pref)}">` : ''}
          ${err}</div>`;
      }
      return `<div class="pd-block" data-opt-block="${o.id}">${head}
        ${o.note ? `<p class="opt-note">${esc(o.note)}</p>` : ''}
        <div class="opt-btns" role="group" aria-label="${esc(o.label)}">${o.choices.map((c, i) => `
          <button type="button" class="opt-btn${c.swatches ? ' has-dot' : ''}" data-opt="${o.id}" data-i="${i}" aria-pressed="${picks[o.id] === c}">
            ${c.swatches ? `<span class="opt-dot" style="background:linear-gradient(135deg, ${c.swatches[0]} 50%, ${c.swatches[1] || c.swatches[0]} 50%)"></span>` : ''}${esc(c.label)}${c.hint || c.price !== undefined || c.add ? `<small>${[c.hint, c.price !== undefined ? money(c.price) : '', c.add ? '+' + money(c.add) : ''].filter(Boolean).join(' · ')}</small>` : ''}
          </button>`).join('')}</div>${err}</div>`;
    }).join('');
    $('#pdPrice').textContent = configPriceText(p);
    $('#barPrice') && ($('#barPrice').textContent = configPriceText(p));
  }

  function configClick(e) {
    const p = product;
    const b = e.target.closest('[data-opt]');
    if (!b) return;
    const o = p.options.find((x) => x.id === b.dataset.opt);
    const y = window.scrollY;
    if (o.type === 'colour') {
      const c = YARN_COLOURS.find((x) => x.name === b.dataset.colourName);
      picks[o.id] = { label: c.name, hex: c.hex };
    } else {
      const before = currentImage(p);
      picks[o.id] = o.choices[Number(b.dataset.i)];
      if (currentImage(p) !== before) drawGallery(p);
    }
    drawOptions(p);
    window.scrollTo({ top: y });
  }

  function addConfigurable() {
    const p = product;
    const missing = p.options.filter(visible).find((o) => !picks[o.id] && !(o.type === 'colour' && $('#pdPref')?.value.trim()));
    if (missing) {
      const block = $(`[data-opt-block="${missing.id}"]`);
      block.classList.remove('invalid'); void block.offsetWidth; block.classList.add('invalid');
      block.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const variant = p.options.filter(visible).filter((o) => picks[o.id])
      .map((o) => `${optLabel(o)}: ${picks[o.id].label}${picks[o.id].hint && o.id === 'size' ? ` (${picks[o.id].hint.split(' · ')[0]})` : ''}`).join(', ');
    const pref = $('#pdPref')?.value.trim();
    addToCart(p, { qty, variant, note: pref ? `Colour request: ${pref}` : '', price: configPrice(p), image: currentImage(p) });
    $$('#addBtn, #barAdd').forEach((b) => { b.classList.add('added'); b.innerHTML = `${icon('check')} Added`; });
    setTimeout(() => $$('#addBtn, #barAdd').forEach((b) => {
      b.classList.remove('added');
      b.innerHTML = b.id === 'addBtn' ? `${icon('bag')} Add to bag` : 'Add to bag';
    }), 1600);
    qty = 1;
    $('#qtyNum').textContent = 1;
    setTimeout(() => open('cartDrawer'), 450);
  }

  window.addEventListener('popstate', (e) => {
    const id = e.state?.id || new URLSearchParams(location.search).get('id');
    if (id) render(id, { replace: false });
  });

  render(new URLSearchParams(location.search).get('id'));
})();
