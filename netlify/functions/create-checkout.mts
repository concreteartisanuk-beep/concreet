// ============================================================
//  CONCREET — CREATE STRIPE CHECKOUT SESSION
// ============================================================
//  The browser sends ONLY product ids and quantities, plus an
//  optional isDeposit flag for bespoke furniture orders:
//
//      { "items": [ { "id": "candle", "quantity": 2 } ], "isDeposit": true }
//
//  Every price, name, description and image is looked up here
//  from assets/catalogue.mjs.
// ============================================================

import type { Config, Context } from '@netlify/functions'
import { CATALOGUE, CURRENCY, FREE_DELIVERY_OVER, DELIVERY_FLAT_RATE } from '../../assets/catalogue.mjs'

const STRIPE_API = 'https://api.stripe.com/v1/checkout/sessions'
const MAX_QTY = 20

function stripeKey(): string | undefined {
  return Netlify.env.get('STRIPE_SECRET_KEY') || Netlify.env.get('STRIP_SECRET_KEY')
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status })
}

/** Pounds -> integer pence, without binary floating point drift. */
function pence(pounds: number): number {
  return Math.round(pounds * 100)
}

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  const key = stripeKey()
  if (!key) {
    console.error('create-checkout: no Stripe secret key configured')
    return json({ error: 'Payments are not configured. Please contact us to order.' }, 500)
  }

  let payload: any
  try {
    payload = await req.json()
  } catch {
    return json({ error: 'Invalid request' }, 400)
  }

  const requested = Array.isArray(payload?.items) ? payload.items : []
  if (requested.length === 0) {
    return json({ error: 'Your basket is empty' }, 400)
  }

  // Merge duplicate ids and clamp quantities before pricing.
  const wanted = new Map<string, number>()
  for (const item of requested) {
    const id = String(item?.id ?? '')
    const qty = Math.floor(Number(item?.quantity ?? item?.qty ?? 0))
    if (!id || !Number.isFinite(qty) || qty < 1) continue
    if (!CATALOGUE[id]) {
      return json({ error: `Sorry, "${id}" is no longer available.` }, 400)
    }
    wanted.set(id, Math.min((wanted.get(id) || 0) + qty, MAX_QTY))
  }

  if (wanted.size === 0) {
    return json({ error: 'Your basket is empty' }, 400)
  }

  // Calculate full order total in pence
  let fullSubtotal = 0
  for (const [id, qty] of wanted) {
    fullSubtotal += pence(CATALOGUE[id].price) * qty
  }

  // 50% deposit is valid if requested AND total order is >= £300 (furniture or major orders)
  const isDepositRequested = Boolean(payload?.isDeposit)
  const isDeposit = isDepositRequested && fullSubtotal >= pence(300)

  const origin = (() => {
    try {
      return new URL(req.url).origin
    } catch {
      return context.site?.url || 'https://concreet.co.uk'
    }
  })()

  const form = new URLSearchParams()
  form.set('mode', 'payment')
  form.set('success_url', `${origin}/success`)
  form.set('cancel_url', `${origin}/shop`)
  // Bespoke shelves ship to the USA (shipping included in the £290 price);
  // every other product remains UK-only.
  const hasBespokeShelves = wanted.has('bespoke-floating-shelves')
  form.set('shipping_address_collection[allowed_countries][0]', 'GB')
  if (hasBespokeShelves) {
    form.set('shipping_address_collection[allowed_countries][1]', 'US')
    // Capture the bespoke specification at checkout; Ian confirms by email before making.
    form.set('custom_fields[0][key]', 'shelf_sizes')
    form.set('custom_fields[0][label][type]', 'custom')
    form.set('custom_fields[0][label][custom]', 'Shelf sizes (each shelf, L x D x H)')
    form.set('custom_fields[0][type]', 'text')
    form.set('custom_fields[0][optional]', 'true')
    form.set('custom_fields[1][key]', 'microcement_finish')
    form.set('custom_fields[1][label][type]', 'custom')
    form.set('custom_fields[1][label][custom]', 'Microcement finish / colour')
    form.set('custom_fields[1][type]', 'text')
    form.set('custom_fields[1][optional]', 'true')
    form.set('custom_text[shipping_address][message]', 'US import duty and taxes are the buyer\'s responsibility and may be charged on arrival.')
  }
  form.set('billing_address_collection', 'auto')
  form.set('phone_number_collection[enabled]', 'false')
  form.set('allow_promotion_codes', 'true')
  form.set('payment_intent_data[statement_descriptor_suffix]', 'CONCREET')

  let chargedSubtotal = 0
  let index = 0
  const summary: string[] = []

  for (const [id, qty] of wanted) {
    const product = CATALOGUE[id]
    const rawUnit = pence(product.price)
    const unit = isDeposit ? Math.round(rawUnit / 2) : rawUnit
    chargedSubtotal += unit * qty
    summary.push(`${id}x${qty}`)

    const p = `line_items[${index}]`
    form.set(`${p}[quantity]`, String(qty))
    form.set(`${p}[price_data][currency]`, CURRENCY)
    form.set(`${p}[price_data][unit_amount]`, String(unit))
    
    const namePrefix = isDeposit ? '50% Production Deposit: ' : ''
    form.set(`${p}[price_data][product_data][name]`, `${namePrefix}${product.name}`)
    
    const depositNote = isDeposit ? ' [50% Production Deposit. Remaining 50% balance payable upon photo/video inspection prior to delivery.]' : ''
    if (product.description) {
      form.set(`${p}[price_data][product_data][description]`, product.description + depositNote)
    }
    if (product.image) {
      const path = product.image.startsWith('/') ? product.image : `/${product.image}`
      form.set(`${p}[price_data][product_data][images][0]`, `${origin}${path}`)
    }
    index++
  }

  // Free UK delivery above the advertised threshold, flat rate below it.
  const deliveryFree = fullSubtotal >= pence(FREE_DELIVERY_OVER)
  const deliveryCost = deliveryFree ? 0 : pence(DELIVERY_FLAT_RATE)
  form.set('shipping_options[0][shipping_rate_data][type]', 'fixed_amount')
  form.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', String(deliveryCost))
  form.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]', CURRENCY)
  form.set(
    'shipping_options[0][shipping_rate_data][display_name]',
    hasBespokeShelves ? 'Shipping included (UK / USA)' : deliveryFree ? 'Free UK delivery' : 'UK delivery',
  )
  form.set('shipping_options[0][shipping_rate_data][delivery_estimate][minimum][unit]', 'business_day')
  form.set('shipping_options[0][shipping_rate_data][delivery_estimate][minimum][value]', hasBespokeShelves ? '14' : '2')
  form.set('shipping_options[0][shipping_rate_data][delivery_estimate][maximum][unit]', 'business_day')
  form.set('shipping_options[0][shipping_rate_data][delivery_estimate][maximum][value]', hasBespokeShelves ? '42' : '5')

  // Metadata for order tracking
  form.set('metadata[basket]', summary.join(','))
  if (isDeposit) {
    form.set('metadata[payment_type]', '50_percent_deposit')
    form.set('metadata[full_order_total]', (fullSubtotal / 100).toFixed(2))
    form.set('metadata[balance_due_prior_to_dispatch]', ((fullSubtotal - chargedSubtotal) / 100).toFixed(2))
  }

  let res: Response
  try {
    res = await fetch(STRIPE_API, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Stripe-Version': '2024-06-20',
      },
      body: form.toString(),
    })
  } catch (err) {
    console.error('create-checkout: could not reach Stripe', err)
    return json({ error: 'Could not reach the payment gateway. Please try again.' }, 502)
  }

  const data: any = await res.json().catch(() => null)

  if (!res.ok || !data?.url) {
    console.error('create-checkout: Stripe rejected the session', res.status, data?.error?.message)
    return json({ error: 'We could not start checkout. Please try again.' }, 502)
  }

  return json({ url: data.url, id: data.id })
}

export const config: Config = {
  path: '/.netlify/functions/create-checkout',
  method: 'POST',
}
