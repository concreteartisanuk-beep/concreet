import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';
import { CATALOGUE } from '../assets/catalogue.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'product');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Read site-data.js
const siteDataCode = fs.readFileSync(path.join(rootDir, 'site-data.js'), 'utf8');
const ctx = {};
vm.runInNewContext(siteDataCode, ctx);
const shopProducts = ctx.SITE_DATA.shop.products || [];

// Map all products combining catalogue and shop data
const allProductMap = new Map();

shopProducts.forEach(p => {
  allProductMap.set(p.id, { ...p });
});

Object.entries(CATALOGUE).forEach(([id, p]) => {
  if (allProductMap.has(id)) {
    allProductMap.set(id, { ...allProductMap.get(id), ...p, id });
  } else {
    allProductMap.set(id, { ...p, id });
  }
});


function furnitureSections(name, price, size) {
  const wa = (t) => 'https://wa.me/447494867646?text=' + encodeURIComponent(t);
  const box = 'background:var(--card);border:1px solid var(--border);border-radius:8px;padding:2rem;margin-top:2rem';
  const h2 = "font-family:'Playfair Display',serif;font-size:1.6rem;font-weight:400;color:#fff;margin-bottom:0.75rem";
  const p = 'color:#c9c4b9;font-size:0.95rem;line-height:1.7;margin-bottom:0.75rem';
  return `
  <section style="${box};border-color:rgba(197,169,117,0.45)">
    <h2 style="${h2}">Every table is unique, and you see yours before it's delivered</h2>
    <p style="${p}">Your table will have the same colour and finish as the one shown. The soft tonal movement in the surface is made by hand, so no two are identical, and that is the point. <strong>We send you photographs of your finished table before it leaves the workshop.</strong></p>
    <p style="${p}">Want to see and touch the finish first? <a href="/product/sample-box" style="color:var(--accent);text-decoration:underline">Order the £19 sample box</a>, which is credited back against your table.</p>
  </section>

  <section style="${box}">
    <h2 style="${h2}">Three ways to move forward</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem">
      <div style="border:1px solid var(--border);border-radius:6px;padding:1.25rem"><strong style="color:#fff">Ready to order</strong><p style="${p};font-size:0.85rem">Order at the size shown. Pay in full or a 50% deposit at checkout, with the balance due when you've approved photos of your finished table.</p><button class="btn-buy-now" onclick="triggerAddBasket()" style="padding:0.8rem">Order — £${price}</button></div>
      <div style="border:1px solid var(--border);border-radius:6px;padding:1.25rem"><strong style="color:#fff">Need advice first?</strong><p style="${p};font-size:0.85rem">Ask the maker anything before spending a penny. Ian usually replies the same evening.</p><a class="btn-add-basket" href="${wa('Hi Ian, I have a question about the ' + name + ' before I order.')}" target="_blank" rel="noopener" style="padding:0.8rem;text-decoration:none">Ask a question</a></div>
      <div style="border:1px solid var(--border);border-radius:6px;padding:1.25rem"><strong style="color:#fff">Design my table</strong><p style="${p};font-size:0.85rem">A different size, height or colour. Free quote, no obligation.</p><a class="btn-add-basket" href="/contact?subject=${encodeURIComponent('Custom ' + name)}" style="padding:0.8rem;text-decoration:none">Get a free quote</a></div>
    </div>
  </section>

  <section style="${box}">
    <h2 style="${h2}">Will it fit my room?</h2>
    <p style="${p}"><strong>As shown:</strong> ${size}</p>
    <ul style="${p};padding-left:1.2rem">
      <li>Leave 40–50 cm between the table and your sofa, close enough to reach a mug and far enough to walk past.</li>
      <li>A coffee table that is about two-thirds the length of your sofa usually looks right.</li>
      <li>Not sure? Mark the size out on the floor with masking tape and live with it for a day.</li>
    </ul>
    <a class="btn-ask-custom" href="${wa('Hi Ian, here is a photo of my room. Which size of ' + name + ' would you recommend?')}" target="_blank" rel="noopener" style="display:inline-block;margin-top:0.5rem;color:var(--accent);border:1px solid rgba(197,169,117,0.5);padding:0.8rem 1.2rem;border-radius:4px;text-decoration:none">Send us a photo of your room and we'll recommend the ideal size, free →</a>
  </section>

  <section style="${box}">
    <h2 style="${h2}">What happens after you order</h2>
    <ol style="${p};padding-left:1.2rem">
      <li><strong>We confirm the details:</strong> size, finish, delivery date and access to your room.</li>
      <li><strong>Made by hand in Gateshead, Tyne and Wear:</strong> formed, hand-trowelled in several passes and sealed.</li>
      <li><strong>You approve it:</strong> we send photos of your finished table before it leaves the workshop.</li>
      <li><strong>Delivered free, anywhere in the UK:</strong> wrapped, protected and brought into your home.</li>
    </ol>
    <p style="${p}">Typical total time: <strong>4–6 weeks</strong> from order to delivery.</p>
  </section>

  <section style="${box}">
    <h2 style="${h2}">Delivery, care and peace of mind</h2>
    <ul style="${p};padding-left:1.2rem">
      <li><strong>Free UK delivery</strong> on every table. We confirm the date and any stair or doorway access with you before dispatch.</li>
      <li><strong>Lighter than solid concrete:</strong> microcement over a rigid core gives a real stone finish without a solid-concrete weight, so it's easy to move into place and safe on normal floors.</li>
      <li><strong>Sealed and wipe-clean:</strong> spills like wine and coffee wipe off with a damp cloth. Use coasters for hot pans, as you would on any natural stone.</li>
      <li><strong>If something's wrong,</strong> for example damage in transit or a table that isn't what we agreed, tell us and we'll put it right. Your statutory rights are not affected.</li>
      <li><strong>Made to order:</strong> because each table is made to your order, the 14-day cancellation right doesn't apply once production starts. <a href="/delivery-returns" style="color:var(--accent);text-decoration:underline">Full delivery and returns terms</a>.</li>
    </ul>
  </section>

  <section style="${box}">
    <h2 style="${h2}">Made by hand. Delivered by the maker.</h2>
    <p style="${p}">Concreet isn't a factory. Every table is built, finished and checked by hand by Ian Henry in our North East workshop. When you order, you know who made it, who you're talking to, and who cares about getting it right.</p>
    <p style="${p}"><a href="https://uk.trustpilot.com/review/concreet.co.uk" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">Read our Trustpilot reviews</a> · <a href="https://www.etsy.com/shop/concreetuk#reviews" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">Read our Etsy reviews</a></p>
  </section>

  <section style="${box};text-align:center">
    <h2 style="${h2}">Ready when you are</h2>
    <button class="btn-buy-now" onclick="triggerAddBasket()" style="max-width:420px;margin:0 auto 0.6rem">Order Your Handmade Table — £${price}</button>
    <p style="font-size:0.8rem;color:var(--muted)">Made to order · 4–6 weeks · Free UK delivery · Secure checkout</p>
  </section>`;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMaterialsForCategory(category, name) {
  const n = (name || '').toLowerCase();
  if (category === 'shelves') {
    return 'Handcrafted architectural microcement, engineered lightweight core, moisture-barrier polyurethane seal';
  } else if (category === 'furniture') {
    return 'Hand-trowelled Italian microcement, engineered timber/composite structural core, velvet matte nano-membrane';
  } else if (n.includes('reed') && n.includes('diffuser')) {
    return 'Hand-cast concrete base, natural rattan reeds, alcohol-free fragrance oil (Fig & Vetiver)';
  } else if (n.includes('essential oil') && n.includes('diffuser')) {
    return 'Hand-poured concrete with natural volcanic rock';
  } else if (n.includes('diffuser')) {
    return 'Porous black volcanic basalt lava stones, hand-cast concrete vessel, pure botanical essential oils';
  } else if (category === 'candles') {
    return '100% natural soy wax, pure fragrance oils, lead-free cotton wick, hand-cast concrete vessel';
  } else if (category === 'skincare') {
    return 'Natural cold-process plant oils, botanical extracts, sustainable plastic-free packaging';
  } else if (category === 'clocks') {
    return 'Hand-cast architectural concrete, silent German quartz movement, spun metallic hands';
  } else if (category === 'bowls') {
    return 'Cast architectural concrete, food-safe waterproof non-porous sealant';
  }
  return 'Architectural concrete, natural eco-friendly materials, handcrafted in the UK';
}

let generatedCount = 0;

// Merged duplicates (Dec 2026): monolith-block-coffee and
// pedestal-rock-round are byte-identical copies of
// architectural-monolith and sculptural-pedestal-round. Skip so
// regeneration never recreates the duplicate pages.
for (const [id, item] of allProductMap.entries()) {
  if (id === 'monolith-block-coffee' || id === 'pedestal-rock-round') continue;
  const name = item.name || 'Handcrafted Concrete Piece';
  const isBespokeShelves = id === 'bespoke-floating-shelves';
  const isFurniture = item.category === 'furniture' || /^(coffee-|dining-|industrial-dining|architectural-monolith|monolith-|minimalist-scandi|sculptural-|pedestal-)/.test(id);
  const price = Number(item.price || 0).toFixed(2);
  const size = item.size || 'Handcrafted in Gateshead, Tyne and Wear, UK';
  const desc = item.description || 'Architectural handcrafted concrete homeware from Concreet UK.';
  const badge = item.badge || 'Handmade in UK';
  
  let imgSrc = item.image || 'images/soap.webp';
  if (imgSrc.startsWith('/')) imgSrc = imgSrc.substring(1);
  const absoluteImgUrl = 'https://concreet.co.uk/' + imgSrc;
  const cdnImgSrc = '/.netlify/images?url=/' + encodeURIComponent(imgSrc) + '&w=800&h=800&fit=cover';

  const cleanDesc = desc.replace(/"/g, "'").trim();
  const pageTitle = `${name} | Concreet Handcrafted UK`;
  const metaDesc = cleanDesc.length > 155 ? cleanDesc.substring(0, 152) + '...' : cleanDesc;
  const pageUrl = `https://concreet.co.uk/product/${id}`;
  const canonicalUrl = `https://concreet.co.uk/product/${id}`;
  const materials = getMaterialsForCategory(item.category, name);
  const shippingCost = Number(price) >= 40 ? '0.00' : '4.95';

  const schemaJson = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": name,
    "image": [
      absoluteImgUrl
    ],
    "description": cleanDesc,
    "sku": id,
    "mpn": id,
    "brand": {
      "@type": "Brand",
      "name": "Concreet"
    },
    "category": item.category || "Homeware",
    "offers": {
      "@type": "Offer",
      "url": pageUrl,
      "priceCurrency": "GBP",
      "price": price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Concreet",
        "url": "https://concreet.co.uk"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": shippingCost,
          "currency": "GBP"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "GB"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 2,
            "unitCode": "DAY"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 3,
            "unitCode": "DAY"
          }
        }
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "GB",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 30,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      }
    },
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<script src="/assets/analytics.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(pageTitle)}</title>
<meta name="description" content="${escapeHtml(metaDesc)}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:title" content="${escapeHtml(pageTitle)}">
<meta property="og:description" content="${escapeHtml(metaDesc)}">
<meta property="og:image" content="${absoluteImgUrl}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:type" content="product">
<meta property="product:price:amount" content="${price}">
<meta property="product:price:currency" content="GBP">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(pageTitle)}">
<meta name="twitter:description" content="${escapeHtml(metaDesc)}">
<meta name="twitter:image" content="${absoluteImgUrl}">
<script type="application/ld+json">
${JSON.stringify(schemaJson, null, 2)}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  img{max-width:100%;height:auto;display:block}
  :root{--bg:#0d0d0d;--card:#141414;--accent:#c5a975;--accent-hover:#d4b885;--text:#f4f1eb;--muted:#8a8578;--border:#2a2a2a}
  body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;line-height:1.6;padding-top:110px}
  a{text-decoration:none;color:inherit}

  .announcement-bar{position:fixed;top:0;left:0;right:0;z-index:102;background:linear-gradient(90deg,#1c1610,#2c2216,#1c1610);color:#d4cfc7;border-bottom:1px solid rgba(197,169,117,0.35);text-align:center;padding:0.42rem 1rem;font-size:0.75rem;letter-spacing:0.8px;font-weight:500;display:flex;align-items:center;justify-content:center;line-height:1.35}
  .announcement-bar strong{color:#fff}

  nav{position:fixed;top:31px;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:1.25rem 5%;background:rgba(13,13,13,0.92);backdrop-filter:blur(16px);border-bottom:1px solid var(--border)}
  .logo{font-family:'Playfair Display',serif;font-size:1.4rem;letter-spacing:2px;color:var(--accent)}
  .nav-links{display:flex;gap:2rem;list-style:none}
  .nav-links a{font-size:0.85rem;letter-spacing:1px;text-transform:uppercase;color:var(--muted);transition:color 0.2s}
  .nav-links a:hover{color:var(--text)}
  .nav-dropdown{position:relative}
  .nav-dropdown > a{display:inline-flex;align-items:center;gap:0.3rem}
  .nav-dropdown .dropdown-menu{display:none;position:absolute;top:100%;left:0;background:#181818;border:1px solid rgba(197,169,117,0.35);border-radius:6px;min-width:310px;box-shadow:0 12px 36px rgba(0,0,0,0.65);list-style:none;padding:0.6rem 0;z-index:100;backdrop-filter:blur(8px)}
  .nav-dropdown:hover .dropdown-menu,.nav-dropdown:focus-within .dropdown-menu{display:block}
  .dropdown-menu li a{display:block;padding:0.65rem 1.25rem;font-size:0.82rem;color:#d8d3c9;text-decoration:none;transition:background 0.2s,color 0.2s;white-space:nowrap}
  .dropdown-menu li a:hover{background:rgba(197,169,117,0.12);color:var(--accent)}
  .dropdown-divider{height:1px;background:var(--border);margin:0.4rem 0}
  .cart-btn{display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;letter-spacing:1px;text-transform:uppercase;color:var(--accent);cursor:pointer;background:none;border:none;font-family:'Inter',sans-serif}

  .p-container{max-width:1150px;margin:2.5rem auto 5rem;padding:0 5%}
  .breadcrumb{font-size:0.85rem;color:var(--muted);margin-bottom:2rem;display:flex;align-items:center;gap:0.5rem}
  .breadcrumb a:hover{color:var(--accent)}

  .product-layout{display:grid;grid-template-columns:1fr 1fr;gap:3.5rem;align-items:start}

  .product-gallery{position:sticky;top:100px}
  .main-image-wrap{background:var(--card);border:1px solid var(--border);border-radius:8px;overflow:hidden;aspect-ratio:1/1;position:relative}
  .main-image-wrap img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s ease}
  .main-image-wrap:hover img{transform:scale(1.04)}
  .product-badge{position:absolute;top:1.25rem;left:1.25rem;font-size:0.75rem;letter-spacing:2px;text-transform:uppercase;padding:0.4rem 1rem;border-radius:999px;font-weight:600;background:rgba(197,169,117,0.18);color:var(--accent);border:1px solid rgba(197,169,117,0.4);backdrop-filter:blur(8px)}

  .product-info{display:flex;flex-direction:column;gap:1.5rem}
  .product-title{font-family:'Playfair Display',serif;font-size:clamp(2rem,3.5vw,2.8rem);font-weight:400;color:#fff;line-height:1.2}
  .product-price-row{display:flex;align-items:baseline;gap:1rem}
  .product-price{font-family:'Playfair Display',serif;font-size:2.2rem;color:var(--accent)}
  .product-vat{font-size:0.8rem;color:var(--muted);letter-spacing:0.5px}

  .rating-row{display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;color:var(--accent)}

  .size-tag-box{display:inline-flex;align-items:center;gap:0.6rem;background:rgba(42,42,42,0.6);border:1px solid var(--border);padding:0.6rem 1.2rem;border-radius:6px;font-size:0.88rem;color:var(--text);width:fit-content}

  .product-desc{font-size:1rem;color:#d4cfc7;line-height:1.75;border-top:1px solid var(--border);padding-top:1.5rem}

  .buy-section{background:rgba(20,20,20,0.8);border:1px solid rgba(197,169,117,0.3);border-radius:8px;padding:1.75rem;margin-top:0.5rem;display:flex;flex-direction:column;gap:1.25rem}
  .qty-label{font-size:0.82rem;letter-spacing:1px;text-transform:uppercase;color:var(--muted)}
  .qty-selector{display:inline-flex;align-items:center;background:var(--bg);border:1px solid var(--border);border-radius:4px;overflow:hidden}
  .qty-btn-p{background:none;border:none;color:var(--text);width:36px;height:36px;font-size:1.1rem;cursor:pointer;transition:background 0.2s}
  .qty-btn-p:hover{background:var(--border)}
  .qty-val-p{width:40px;text-align:center;font-weight:600;font-size:0.95rem}

  .btn-buy-now{display:flex;align-items:center;justify-content:center;gap:0.75rem;width:100%;background:var(--accent);color:#0d0d0d;font-weight:700;font-size:1rem;letter-spacing:1.5px;text-transform:uppercase;padding:1.2rem;border-radius:4px;border:1px solid var(--accent);cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.3s cubic-bezier(0.16,1,0.3,1);box-shadow:0 4px 15px rgba(197,169,117,0.25)}
  .btn-buy-now:hover{background:var(--accent-hover);border-color:var(--accent-hover);transform:translateY(-2px);box-shadow:0 6px 20px rgba(197,169,117,0.4)}
  .btn-buy-now:active{transform:translateY(0)}

  .btn-add-basket{display:flex;align-items:center;justify-content:center;gap:0.5rem;width:100%;background:transparent;color:var(--text);font-weight:600;font-size:0.9rem;letter-spacing:1px;text-transform:uppercase;padding:1rem;border-radius:4px;border:1px solid var(--border);cursor:pointer;transition:all 0.2s}
  .btn-add-basket:hover{border-color:var(--accent);color:var(--accent)}

  .buy-guarantees{display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;font-size:0.78rem;color:var(--muted);padding-top:0.75rem;border-top:1px solid var(--border)}
  .g-item{display:flex;align-items:center;gap:0.4rem}

  .specs-section{margin-top:2rem}
  .specs-title{font-family:'Playfair Display',serif;font-size:1.3rem;color:#fff;margin-bottom:1rem;font-weight:400}
  .specs-table{width:100%;border-collapse:collapse;font-size:0.88rem}
  .specs-table td{padding:0.75rem 1rem;border-bottom:1px solid var(--border)}
  .specs-table td:first-child{color:var(--muted);width:38%;font-weight:500}
  .specs-table td:last-child{color:var(--text)}

  .cart-overlay{display:none;position:fixed;inset:0;z-index:998;background:rgba(0,0,0,0.7)}
  .cart-overlay.open{display:block}
  .cart-drawer{position:fixed;top:0;right:0;bottom:0;z-index:999;width:min(420px,100vw);background:#1a1a1a;border-left:1px solid var(--border);transform:translateX(100%);transition:transform 0.35s cubic-bezier(0.4,0,0.2,1);display:flex;flex-direction:column}
  .cart-drawer.open{transform:translateX(0)}
  .cart-header{display:flex;align-items:center;justify-content:space-between;padding:1.5rem;border-bottom:1px solid var(--border)}
  .cart-header h3{font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:400;color:#fff}
  .cart-close{background:none;border:none;color:var(--muted);font-size:1.4rem;cursor:pointer;line-height:1;padding:0.25rem}
  .cart-items{flex:1;overflow-y:auto;padding:1.25rem}
  .cart-empty{text-align:center;padding:3rem 1rem;color:var(--muted);font-size:0.9rem}
  .cart-item{display:grid;grid-template-columns:64px 1fr auto;gap:1rem;align-items:center;padding:1rem 0;border-bottom:1px solid var(--border)}
  .cart-item img{width:64px;height:64px;object-fit:cover;border-radius:2px}
  .cart-item-name{font-size:0.9rem;color:var(--text);margin-bottom:0.25rem}
  .cart-item-price{font-size:0.82rem;color:var(--accent)}
  .qty-ctrl{display:flex;align-items:center;gap:0.5rem}
  .qty-btn{background:var(--border);border:none;color:var(--text);width:26px;height:26px;border-radius:2px;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center}
  .qty-btn:hover{background:var(--accent);color:#0d0d0d}
  .qty-num{font-size:0.88rem;min-width:20px;text-align:center}
  .cart-footer{padding:1.25rem;border-top:1px solid var(--border)}
  .cart-total-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
  .cart-delivery-note{font-size:0.78rem;color:var(--accent);margin-bottom:0.75rem;min-height:1rem}
  .cart-total-label{color:var(--muted);font-size:0.85rem;text-transform:uppercase;letter-spacing:1px}
  .cart-total-val{font-family:'Playfair Display',serif;font-size:1.6rem;color:var(--accent)}
  .btn-stripe{display:block;width:100%;background:var(--accent);color:#0d0d0d;font-weight:700;font-size:0.92rem;letter-spacing:1.5px;text-transform:uppercase;padding:1.1rem;border-radius:4px;border:1px solid var(--accent);cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.3s cubic-bezier(0.16,1,0.3,1);margin-bottom:0.75rem}
  .btn-stripe:hover{background:var(--accent-hover);border-color:var(--accent-hover);transform:translateY(-2px);box-shadow:0 4px 15px rgba(197,169,117,0.25)}

  @media(max-width:768px){
    .announcement-bar{font-size:0.67rem;padding:0.35rem 0.5rem;line-height:1.25}
    nav{top:28px}
    body{padding-top:95px}
    .product-layout{grid-template-columns:1fr;gap:2rem}
    .product-gallery{position:static}
  }
</style>
</head>
<body>

<div class="cart-overlay" id="cart-overlay" onclick="closeCart()"></div>
<div class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Your basket" aria-hidden="true">
  <div class="cart-header">
    <h3>Your Basket</h3>
    <button class="cart-close" onclick="closeCart()" aria-label="Close basket">✕</button>
  </div>
  <div class="cart-items" id="cart-items" aria-live="polite"><div class="cart-empty">Your basket is empty</div></div>
  <div class="cart-footer">
    <div class="cart-total-row">
      <span class="cart-total-label">Total</span>
      <span class="cart-total-val" id="cart-total">£0.00</span>
    </div>
    <p class="cart-delivery-note" id="cart-delivery-note"></p>
    <button class="btn-stripe" id="btn-stripe" onclick="goToStripe()" disabled>Checkout Securely →</button>
    <p style="font-size:0.75rem;color:var(--muted);text-align:center;">🔒 Secure payment via Stripe · Free UK delivery over £40</p>
  </div>
</div>

<div class="announcement-bar">
  <span>Handmade in Gateshead, Tyne and Wear · <strong>Free UK delivery</strong> on all furniture · Made to order in 4–6 weeks · <a href="https://uk.trustpilot.com/review/concreet.co.uk" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">Read our reviews</a></span>
</div>

<nav>
  <a class="logo" href="/" aria-label="Concreet — home">CONCREET</a>
  <ul class="nav-links">
    <li><a href="/">Home</a></li>
    <li class="nav-dropdown">
      <a href="/furniture">Furniture <span style="font-size:0.65em;margin-left:2px">▼</span></a>
      <ul class="dropdown-menu">
        <li><a href="/furniture#architectural-monolith">✦ Architectural Monolith Coffee Table</a></li>
        <li><a href="/furniture#industrial-dining-table">✦ Industrial Microcement Dining Table</a></li>
        <li><a href="/furniture#strata-tiered">✦ The Strata Dual-Tier Floating Table</a></li>
        <li><a href="/furniture#round-drum">✦ The Round Drum Coffee Table</a></li>
        <li><a href="/furniture#chiseled-rock-edge">✦ The Chiseled Rock-Face Table</a></li>
        <li><a href="/furniture#shelves">✦ Floating Shelves (New)</a></li>
        <li class="dropdown-divider"></li>
        <li><a href="/furniture#more-tables">Explore More Custom Table Designs →</a></li>
      </ul>
    </li>
    <li><a href="/shop">Shop</a></li>
    <li><a href="/shop#shelves" style="color:var(--accent);font-weight:600">Shelves (New)</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
  <button class="cart-btn" onclick="openCart()" aria-label="Open basket">🛒 Basket <span id="cart-count" style="display:none;background:var(--accent);color:#0d0d0d;border-radius:999px;padding:0 6px;font-size:0.75rem;font-weight:700;margin-left:4px">0</span></button>
</nav>

<main class="p-container">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href="/">Home</a> &rsaquo; <a href="/shop">Shop</a> &rsaquo; <span>${escapeHtml(name)}</span>
  </nav>

  <div class="product-layout">
    <!-- Left: Gallery -->
    <div class="product-gallery">
      <div class="main-image-wrap">
        <img id="p-img" src="${cdnImgSrc}" alt="${escapeHtml(name)} — Handcrafted in Gateshead, Tyne and Wear, UK" width="600" height="600" loading="eager" decoding="async">
        <span id="p-badge" class="product-badge">${escapeHtml(badge)}</span>
      </div>
    </div>

    <!-- Right: Sales Specs & Buy Panel -->
    <div class="product-info">
      <h1 id="p-title" class="product-title">${escapeHtml(name)}</h1>
      
      <div class="rating-row">
        <span style="color:var(--muted);">Read verified customer reviews on <a href="https://uk.trustpilot.com/review/concreet.co.uk" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">Trustpilot</a> and <a href="https://www.etsy.com/shop/concreetuk#reviews" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">Etsy</a></span>
      </div>

      <div class="product-price-row">
        <span id="p-price" class="product-price">£${price}</span>
        <span class="product-vat">${isFurniture ? 'Free UK delivery · Made to order in 4–6 weeks' : 'Free UK delivery over £40 · Dispatched in 2–3 days'}</span>
      </div>

      <div id="p-size-box" class="size-tag-box">
        <span>📏</span> <strong id="p-size-text">${escapeHtml(size)}</strong>
      </div>

      <p id="p-desc" class="product-desc">
        ${escapeHtml(desc)}
      </p>

      <!-- Instant Buy Action Box -->
      <div class="buy-section">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span class="qty-label">Quantity</span>
          <div class="qty-selector">
            <button class="qty-btn-p" onclick="updateQty(-1)">−</button>
            <span id="p-qty" class="qty-val-p">1</span>
            <button class="qty-btn-p" onclick="updateQty(1)">+</button>
          </div>
        </div>

        <button class="btn-buy-now" id="btn-buy-now" onclick="triggerBuyNowNewWindow()">
          ${isFurniture ? 'Order Your Handmade Table — £' + price : 'Buy Now'}
        </button>

        <button class="btn-add-basket" id="btn-add-basket" onclick="triggerAddBasket()">
          ${isFurniture ? 'Add to Basket (pay in full or 50% deposit)' : 'Add to Basket'}
        </button>
        ${isFurniture ? '<p style="font-size:0.78rem;color:var(--muted);text-align:center;margin:-0.25rem 0 0">Made to order · 4–6 weeks · Free UK delivery · Photos of your finished table before delivery · Secure Stripe checkout</p>' : ''}

        <a class="btn-ask-custom" href="https://wa.me/447494867646?text=${encodeURIComponent(`Hi Ian, I have a question about custom dimensions or options for the ${name} on concreet.co.uk`)}" target="_blank" style="display:flex;align-items:center;justify-content:center;gap:0.5rem;width:100%;background:transparent;color:var(--accent);font-weight:600;font-size:0.85rem;letter-spacing:1px;text-transform:uppercase;padding:0.9rem;border-radius:4px;border:1px solid rgba(197,169,117,0.4);text-decoration:none;transition:all 0.2s">
          ${isFurniture ? 'Need advice first? Ask the maker' : 'Questions? Ask Ian'}
        </a>

        <div class="buy-guarantees">
          <div class="g-item">✓ Handmade in Gateshead, Tyne and Wear</div>
          <div class="g-item">✓ Sealed &amp; wipe-clean</div>
          <div class="g-item">✓ ${isFurniture ? 'Free UK delivery' : 'Tracked UK delivery'}</div>
          <div class="g-item">✓ Secure Stripe checkout</div>
        </div>
      </div>

      <!-- Specs Table -->
      <div class="specs-section">
        <h3 class="specs-title">Full Product Specifications</h3>
        <table class="specs-table">
          <tr id="row-dimensions">
            <td>Dimensions &amp; Weight</td>
            <td id="spec-size">${escapeHtml(size)}</td>
          </tr>
          <tr id="row-material">
            <td>Materials</td>
            <td id="spec-material">${escapeHtml(materials)}</td>
          </tr>
          <tr id="row-origin">
            <td>Origin</td>
            <td>Handcrafted in Gateshead, Tyne and Wear, UK</td>
          </tr>
          <tr id="row-shipping">
            <td>Shipping</td>
            <td>${isFurniture ? 'Free UK delivery, arranged with you before dispatch' : 'Tracked UK Courier (' + (Number(price) >= 40 ? 'Free Delivery' : '£4.95 standard') + ')'}</td>
          </tr>
        </table>
      </div>

    </div>
  </div>
  ${isBespokeShelves ? '<section style="background:var(--card);border:1px solid var(--border);border-radius:8px;padding:2rem;margin-top:2rem"><h2>Bespoke sizes, finish &amp; US delivery</h2><p>£290 includes shipping to the USA. US import duty and taxes are the buyer\'s responsibility and may be charged on arrival (duty owed from the first dollar; no $800 duty-free threshold). Sizes and Microcement finish are confirmed with Ian by email (concreteartisanuk@gmail.com) before making. Wood-based core coated in Microcement, approx 6kg / 13lb per shelf. Wall rail (A) supplied; shelf (B) clips onto it. Screws, plugs and anchors not supplied.</p></section>' : ''}
  ${isFurniture ? furnitureSections(name, price, size) : ''}
</main>

<script src="/site-data.js"></script>
<script type="module" src="/assets/cart.js"></script>
<script>
  const currentProduct = ${JSON.stringify({ id, name, price: Number(price), image: item.image, size, description: desc })};
  if (window.trackEvent) window.trackEvent('view_item', { currency: 'GBP', value: currentProduct.price, items: [{ item_id: currentProduct.id, item_name: currentProduct.name, price: currentProduct.price }] });
  let currentQty = 1;

  function updateQty(delta) {
    currentQty = Math.max(1, Math.min(99, currentQty + delta));
    document.getElementById('p-qty').textContent = currentQty;
  }

  function triggerBuyNowNewWindow() {
    if (window.buyNowInNewWindow) {
      window.buyNowInNewWindow(currentProduct.id, currentQty);
    } else {
      alert('Checkout engine loading... Please try again in a second.');
    }
  }

  function triggerAddBasket() {
    for (let i = 0; i < currentQty; i++) {
      if (window.addToCart) window.addToCart(currentProduct.id);
    }
  }
</script>

<!-- Floating WhatsApp Chat Button -->
<div class="floating-whatsapp-bar" style="position:fixed;bottom:1.5rem;left:1.5rem;z-index:997;display:flex;align-items:center;background:rgba(18,18,18,0.92);border:1px solid rgba(74,222,128,0.45);padding:0.6rem 1.1rem;border-radius:99px;box-shadow:0 8px 30px rgba(0,0,0,0.8),0 0 16px rgba(74,222,128,0.2);backdrop-filter:blur(12px);transition:transform 0.25s ease;">
  <a href="https://wa.me/447494867646?text=Hi%20Ian,%20I%20have%20a%20question%20about%20the%20${encodeURIComponent(name)}%20on%20concreet.co.uk" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;gap:0.6rem;color:#4ade80;text-decoration:none;font-size:0.82rem;font-weight:700;font-family:'Inter',sans-serif;letter-spacing:0.3px">
    <span style="display:inline-block;width:9px;height:9px;background:#4ade80;border-radius:50%;box-shadow:0 0 8px #4ade80"></span>
    <span>💬 WhatsApp Ian: 07494 867646</span>
  </a>
</div>

</body>
</html>`;

  fs.writeFileSync(path.join(outDir, `${id}.html`), html, 'utf8');
  generatedCount++;
}

console.log(`Successfully generated ${generatedCount} SEO-optimized product pages in /product/`);
