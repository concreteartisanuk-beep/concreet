// ============================================================
//  CONCREET — SHARED BASKET
// ============================================================
//  One basket, shared by every page and persisted to
//  localStorage. Previously each page kept its own in-memory
//  basket, so moving from the homepage to /shop silently
//  emptied it.
//
//  Only product IDs and quantities are ever stored or sent to
//  the server. Prices come from assets/catalogue.mjs, and the
//  checkout function re-reads them server-side, so a tampered
//  basket cannot change what is charged.
// ============================================================

import { CATALOGUE, FREE_DELIVERY_OVER } from './catalogue.mjs'

const STORAGE_KEY = 'concreet_basket_v1'

/** @type {Record<string, number>} product id -> quantity */
let basket = {}
let lastFocused = null

// ---------- persistence ----------

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    basket = {}
    // Drop anything that is no longer a real product, so a stale
    // basket can never resurrect a discontinued item.
    for (const [id, qty] of Object.entries(parsed)) {
      const n = parseInt(qty, 10)
      if (CATALOGUE[id] && n > 0) basket[id] = Math.min(n, 99)
    }
  } catch {
    basket = {}
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(basket))
  } catch {
    // Private browsing with storage disabled — the basket still
    // works for this page, it just will not survive navigation.
  }
}

// ---------- image helper ----------

/** Route an image through Netlify Image CDN at the size actually displayed. */
export function cdnImg(path, width) {
  if (!path) return ''
  const clean = path.startsWith('/') ? path : '/' + path
  return `/.netlify/images?url=${encodeURIComponent(clean)}&w=${width}&fit=cover`
}

// ---------- basket operations ----------

function addToCart(id) {
  if (!CATALOGUE[id]) {
    console.warn('[basket] unknown product id:', id)
    return
  }
  basket[id] = Math.min((basket[id] || 0) + 1, 99)
  save()
  if (window.trackEvent) {
    window.trackEvent('add_to_cart', {
      currency: 'GBP',
      value: CATALOGUE[id].price,
      items: [{ item_id: id, item_name: CATALOGUE[id].name, price: CATALOGUE[id].price, quantity: 1 }],
    })
  }
  renderCart()
  openCart()
}

function changeQty(id, delta) {
  if (!basket[id]) return
  basket[id] += delta
  if (basket[id] < 1) delete basket[id]
  save()
  renderCart()
}

function removeItem(id) {
  delete basket[id]
  save()
  renderCart()
}

function totals() {
  let count = 0
  let total = 0
  for (const [id, qty] of Object.entries(basket)) {
    const p = CATALOGUE[id]
    if (!p) continue
    count += qty
    total += p.price * qty
  }
  return { count, total }
}

// ---------- rendering ----------

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
}

function renderCart() {
  const { count, total } = totals()

  const countEl = document.getElementById('cart-count')
  if (countEl) {
    countEl.textContent = String(count)
    countEl.style.display = count > 0 ? 'inline' : 'none'
  }

  const totalEl = document.getElementById('cart-total')
  if (totalEl) totalEl.textContent = '£' + total.toFixed(2)

  const btn = document.getElementById('btn-stripe')
  if (btn) btn.disabled = count === 0

  const noteEl = document.getElementById('cart-delivery-note')
  if (noteEl) {
    const remaining = FREE_DELIVERY_OVER - total
    if (count === 0) {
      noteEl.innerHTML = ''
    } else if (remaining > 0) {
      const upsellId = !basket['soap'] ? 'soap' : (!basket['lipbalm'] ? 'lipbalm' : (!basket['sml-candle'] ? 'sml-candle' : 'holder'))
      const item = CATALOGUE[upsellId]
      const percent = Math.min(100, Math.max(5, Math.round((total / FREE_DELIVERY_OVER) * 100)))
      const upsellBtn = item ? `<button type="button" class="cart-upsell-btn" onclick="addToCart('${upsellId}')" aria-label="Add ${escapeHtml(item.name)} for £${item.price.toFixed(2)} to unlock free delivery">+ Add ${escapeHtml(item.name)} (£${item.price.toFixed(2)})</button>` : ''
      noteEl.innerHTML = `
        <div class="cart-progress-wrap">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;font-size:0.75rem;">
            <span>Spend <strong style="color:var(--accent);">£${remaining.toFixed(2)}</strong> more for <strong>FREE UK Delivery</strong></span>
            <span style="color:var(--muted);">${percent}%</span>
          </div>
          <div style="background:#222;border-radius:99px;height:5px;overflow:hidden;width:100%;margin-bottom:0.6rem;">
            <div style="background:var(--accent);height:100%;width:${percent}%;transition:width 0.3s ease;"></div>
          </div>
          ${upsellBtn}
        </div>
      `
    } else {
      noteEl.innerHTML = '<div style="color:#34d399;font-weight:600;font-size:0.8rem;padding:0.25rem 0;display:flex;align-items:center;gap:0.4rem;"><span>✓</span> Your order qualifies for FREE UK Delivery</div>'
    }
  }

  const el = document.getElementById('cart-items')
  if (!el) return

  const ids = Object.keys(basket)
  if (ids.length === 0) {
    el.innerHTML = '<div class="cart-empty">Your basket is empty</div>'
    return
  }

  const itemsHtml = ids
    .map((id) => {
      const p = CATALOGUE[id]
      const qty = basket[id]
      const name = escapeHtml(p.name)
      return (
        '<div class="cart-item">' +
        `<img src="${cdnImg(p.image, 128)}" alt="" width="64" height="64" loading="lazy">` +
        `<div><div class="cart-item-name">${name}</div>` +
        `<div class="cart-item-price">£${(p.price * qty).toFixed(2)}</div></div>` +
        '<div class="qty-ctrl">' +
        `<button class="qty-btn" data-qty="-1" data-id="${id}" aria-label="Reduce quantity of ${name}">−</button>` +
        `<span class="qty-num" aria-label="Quantity">${qty}</span>` +
        `<button class="qty-btn" data-qty="1" data-id="${id}" aria-label="Increase quantity of ${name}">+</button>` +
        '</div></div>'
      )
    })
    .join('')

  const upsells = getUpsellRecommendations()
  let upsellsHtml = ''
  if (upsells.length > 0) {
    upsellsHtml = `
      <div class="cart-upsell-section">
        <div class="cart-upsell-header">Complete the Look · Studio Pairings</div>
        ${upsells
          .map((u) => {
            const item = CATALOGUE[u.id]
            if (!item) return ''
            return `
              <div class="cart-upsell-card">
                <img src="${cdnImg(item.image, 96)}" alt="" width="48" height="48" loading="lazy">
                <div>
                  <div class="cart-upsell-name">${escapeHtml(item.name)}</div>
                  <div class="cart-upsell-tag">${escapeHtml(u.tag)}</div>
                  <div class="cart-upsell-price">£${item.price.toFixed(2)}</div>
                </div>
                <button type="button" class="btn-quick-add" onclick="addToCart('${u.id}')">+ Add</button>
              </div>
            `
          })
          .join('')}
      </div>
    `
  }

  el.innerHTML = itemsHtml + upsellsHtml
}

function getUpsellRecommendations() {
  const idsInCart = Object.keys(basket)
  const hasFurniture = idsInCart.some((id) => {
    const p = CATALOGUE[id]
    return p && (p.category === 'furniture' || id.startsWith('coffee-') || id === 'dining-table')
  })

  const candidates = []

  if (hasFurniture && !basket['sample-box'] && CATALOGUE['sample-box']) {
    candidates.push({
      id: 'sample-box',
      tag: '100% credited against your table',
    })
  }

  if (!basket['bundle-stocking-filler'] && CATALOGUE['bundle-stocking-filler']) {
    candidates.push({
      id: 'bundle-stocking-filler',
      tag: 'Stocking Filler Duo · Save £7',
    })
  }

  if (!basket['sml-candle'] && CATALOGUE['sml-candle']) {
    candidates.push({
      id: 'sml-candle',
      tag: '45h soy wax · Hand-cast vessel',
    })
  }

  if (!basket['diffuser'] && CATALOGUE['diffuser']) {
    candidates.push({
      id: 'diffuser',
      tag: 'Lasts up to 3 months',
    })
  }

  if (!basket['concertina-bowl'] && CATALOGUE['concertina-bowl']) {
    candidates.push({
      id: 'concertina-bowl',
      tag: 'Architectural fluted centerpiece',
    })
  }

  if (!basket['soap'] && CATALOGUE['soap']) {
    candidates.push({
      id: 'soap',
      tag: 'Cold-pressed botanicals',
    })
  }

  return candidates.slice(0, 2)
}

// ---------- drawer (with focus management) ----------

function focusable(root) {
  return [...root.querySelectorAll('button, [href], input, select, textarea')].filter(
    (el) => !el.disabled && el.offsetParent !== null,
  )
}

function openCart() {
  const drawer = document.getElementById('cart-drawer')
  const overlay = document.getElementById('cart-overlay')
  if (!drawer) return
  lastFocused = document.activeElement
  drawer.classList.add('open')
  drawer.removeAttribute('aria-hidden')
  if (overlay) overlay.classList.add('open')
  document.body.style.overflow = 'hidden'
  const first = focusable(drawer)[0]
  if (first) first.focus()
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer')
  const overlay = document.getElementById('cart-overlay')
  if (!drawer) return
  drawer.classList.remove('open')
  drawer.setAttribute('aria-hidden', 'true')
  if (overlay) overlay.classList.remove('open')
  document.body.style.overflow = ''
  if (lastFocused && lastFocused.focus) lastFocused.focus()
  lastFocused = null
}

function isOpen() {
  const drawer = document.getElementById('cart-drawer')
  return drawer && drawer.classList.contains('open')
}

function toggleMenu() {
  const menu = document.getElementById('mobile-menu')
  const burger = document.getElementById('hamburger')
  if (!menu) return
  const open = menu.classList.toggle('open')
  if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false')
}

// ---------- checkout ----------

async function goToStripe() {
  const items = Object.entries(basket).map(([id, quantity]) => ({ id, quantity }))
  if (items.length === 0) return
  if (window.trackEvent) {
    window.trackEvent('begin_checkout', {
      currency: 'GBP',
      value: items.reduce((sum, i) => sum + (CATALOGUE[i.id] ? CATALOGUE[i.id].price * i.quantity : 0), 0),
      items: items.map((i) => ({
        item_id: i.id,
        item_name: CATALOGUE[i.id] ? CATALOGUE[i.id].name : i.id,
        price: CATALOGUE[i.id] ? CATALOGUE[i.id].price : 0,
        quantity: i.quantity,
      })),
    })
  }

  const btn = document.getElementById('btn-stripe')
  const original = btn ? btn.textContent : ''
  if (btn) {
    btn.disabled = true
    btn.textContent = 'Redirecting to Stripe…'
  }

  try {
    // Only IDs and quantities go over the wire. The function
    // prices the order from the server-side catalogue.
    const res = await fetch('/.netlify/functions/create-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, isDeposit: isDepositMode }),
    })
    const data = await res.json().catch(() => ({}))

    if (res.ok && data.url) {
      window.location.href = data.url
      return
    }
    alert('Payment error: ' + (data.error || 'We could not start checkout. Please try again.'))
  } catch {
    alert('Could not connect to the payment gateway. Please try again.')
  }

  if (btn) {
    btn.disabled = false
    btn.textContent = original
  }
}

/** Instantly purchase a single item in a new window/tab via Stripe */
async function buyNowInNewWindow(id, quantity = 1) {
  if (!CATALOGUE[id]) {
    console.warn('[checkout] unknown product id:', id)
    return
  }

  if (window.trackEvent) {
    window.trackEvent('begin_checkout', {
      currency: 'GBP',
      value: CATALOGUE[id].price * quantity,
      items: [{ item_id: id, item_name: CATALOGUE[id].name, price: CATALOGUE[id].price, quantity }],
    })
  }

  // Pre-open new tab synchronously within user gesture to bypass browser popup blockers
  const newWin = window.open('about:blank', '_blank')
  if (newWin) {
    newWin.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Connecting to Secure Checkout — Concreet</title>
        <style>
          body { background: #0d0d0d; color: #f4f1eb; font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; text-align: center; }
          .spinner { width: 48px; height: 48px; border: 3px solid rgba(197, 169, 117, 0.2); border-top-color: #c5a975; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1.5rem; }
          @keyframes spin { to { transform: rotate(360deg); } }
          h2 { color: #c5a975; font-weight: 400; margin-bottom: 0.5rem; }
          p { color: #8a8578; font-size: 0.9rem; }
        </style>
      </head>
      <body>
        <div>
          <div class="spinner"></div>
          <h2>Redirecting to Stripe Secure Checkout…</h2>
          <p>Handcrafted in North East England · Free UK delivery over £40</p>
        </div>
      </body>
      </html>
    `)
  }

  try {
    const res = await fetch('/.netlify/functions/create-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ id, quantity }] }),
    })
    const data = await res.json().catch(() => ({}))

    if (res.ok && data.url) {
      if (newWin) {
        newWin.location.href = data.url
      } else {
        window.location.href = data.url
      }
      return
    }
    if (newWin) newWin.close()
    alert('Payment gateway error: ' + (data.error || 'Could not launch checkout.'))
  } catch (err) {
    if (newWin) newWin.close()
    alert('Could not connect to payment gateway. Please try again.')
  }
}

/** Clear the basket — called by the order confirmation page. */
function clearCart() {
  basket = {}
  save()
  renderCart()
}

function injectStyles() {
  if (document.getElementById('cart-dynamic-styles')) return
  const style = document.createElement('style')
  style.id = 'cart-dynamic-styles'
  style.textContent = `
    .cart-upsell-btn {
      background: rgba(197, 169, 117, 0.12);
      border: 1px dashed var(--accent);
      color: var(--accent);
      width: 100%;
      padding: 0.5rem 0.75rem;
      border-radius: 4px;
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
      text-align: center;
      transition: all 0.2s ease;
      display: block;
      font-family: inherit;
    }
    .cart-upsell-btn:hover {
      background: var(--accent);
      color: #0d0d0d;
      border-style: solid;
      transform: translateY(-1px);
    }
    .cart-progress-wrap {
      margin: 0.5rem 0 0.85rem;
      background: rgba(25, 25, 25, 0.7);
      border: 1px solid var(--border);
      padding: 0.65rem 0.75rem;
      border-radius: 6px;
    }
    .cart-upsell-section {
      margin-top: 1.25rem;
      padding-top: 1.1rem;
      border-top: 1px dashed var(--border);
    }
    .cart-upsell-header {
      font-size: 0.72rem;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.75rem;
      font-weight: 600;
    }
    .cart-upsell-card {
      display: grid;
      grid-template-columns: 48px 1fr auto;
      gap: 0.75rem;
      align-items: center;
      background: rgba(22, 22, 22, 0.75);
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 0.5rem 0.65rem;
      margin-bottom: 0.5rem;
      transition: border-color 0.2s;
    }
    .cart-upsell-card:hover {
      border-color: rgba(197, 169, 117, 0.4);
    }
    .cart-upsell-card img {
      width: 48px;
      height: 48px;
      object-fit: cover;
      border-radius: 2px;
    }
    .cart-upsell-name {
      font-size: 0.8rem;
      color: var(--text);
      font-weight: 500;
      line-height: 1.2;
      margin-bottom: 0.15rem;
    }
    .cart-upsell-tag {
      font-size: 0.68rem;
      color: var(--muted);
      line-height: 1.2;
    }
    .cart-upsell-price {
      font-size: 0.78rem;
      color: var(--accent);
      font-weight: 600;
      margin-top: 0.15rem;
    }
    .btn-quick-add {
      background: transparent;
      border: 1px solid var(--accent);
      color: var(--accent);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      padding: 0.4rem 0.75rem;
      border-radius: 3px;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .btn-quick-add:hover {
      background: var(--accent);
      color: #0d0d0d;
    }
  `
  document.head.appendChild(style)
}

function init() {
  injectStyles()
  load()
  renderCart()

  // Quantity buttons are delegated so re-rendering the list
  // never leaves stale handlers behind.
  const items = document.getElementById('cart-items')
  if (items) {
    items.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty]')
      if (!btn) return
      changeQty(btn.dataset.id, parseInt(btn.dataset.qty, 10))
    })
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isOpen()) closeCart()
      const menu = document.getElementById('mobile-menu')
      if (menu && menu.classList.contains('open')) toggleMenu()
    }
    // Keep tabbing inside the drawer while it is open.
    if (e.key === 'Tab' && isOpen()) {
      const drawer = document.getElementById('cart-drawer')
      const f = focusable(drawer)
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  })

  // Another tab changed the basket — stay in step.
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      load()
      renderCart()
    }
  })

  const drawer = document.getElementById('cart-drawer')
  if (drawer && !drawer.classList.contains('open')) {
    drawer.setAttribute('aria-hidden', 'true')
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}

// Exposed globally because the product cards use inline onclick
// attributes. addToCart tolerates the old four-argument calls
// (name/price/image) and ignores everything after the id.
Object.assign(window, {
  addToCart,
  changeQty,
  removeItem,
  openCart,
  closeCart,
  toggleMenu,
  goToStripe,
  buyNowInNewWindow,
  clearCart,
  cdnImg,
  CONCREET_CATALOGUE: CATALOGUE,
})

