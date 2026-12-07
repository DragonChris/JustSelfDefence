/**
 * Cloudflare Worker: live place counts, and overbooking protection, for Stripe bookings.
 *
 * GET /          → { "<run id>": { "capacity": 14, "left": 6, "waitingList": true }, ... }
 *                  The site's LivePlaces script polls this. Cached for 1 minute.
 * POST /stripe   → Stripe webhook (checkout.session.completed). After each booking it re-reads the
 *                  run's Payment Links and sets every ticket's limit to "sold + places left", or
 *                  switches them all off when the run is full. Without this, two ticket types
 *                  (e.g. Full course and Deposit) could together sell more than the capacity
 *                  between hourly syncs.
 *
 * The run list comes from the site itself (RUNS_URL → /book/runs.json), so new courses need
 * no Worker changes. Secrets: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET. See worker/README.md.
 */
const CACHE_SECONDS = 60;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === 'POST' && url.pathname === '/stripe') return webhook(request, env);

    const origin = request.headers.get('Origin') ?? '';
    const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0] ?? '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      Vary: 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: cors });

    const cache = caches.default;
    const cacheKey = new Request(new URL('/places-v2', request.url).toString());
    let res = await cache.match(cacheKey);
    if (!res) {
      try {
        const runs = await loadRuns(env);
        const out = {};
        for (const run of runs) {
          const { left } = await places(run, env);
          out[run.id] = { capacity: run.capacity, left, waitingList: run.waitingList };
        }
        res = new Response(JSON.stringify(out), {
          headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${CACHE_SECONDS}` },
        });
        ctx.waitUntil(cache.put(cacheKey, res.clone()));
      } catch (err) {
        return new Response(JSON.stringify({ error: String(err) }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } });
      }
    }
    const out = new Response(res.body, res);
    Object.entries(cors).forEach(([k, v]) => out.headers.set(k, v));
    return out;
  },
};

/* ---------- Stripe ---------- */

async function stripe(env, method, path, body) {
  if (!env.STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY secret is not set');
  const r = await fetch(`https://api.stripe.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
    },
    body: body ? new URLSearchParams(body) : undefined,
  });
  if (!r.ok) throw new Error(`Stripe ${r.status} for ${path}`);
  return r.json();
}

async function loadRuns(env) {
  const r = await fetch(env.RUNS_URL, { cf: { cacheTtl: 300 } });
  if (!r.ok) throw new Error(`runs.json ${r.status}`);
  return r.json();
}

async function places(run, env) {
  const links = await Promise.all(run.paymentLinks.map((id) => stripe(env, 'GET', `/v1/payment_links/${id}`)));
  const taken = run.bookedOffline + links.reduce((n, l) => n + (l.restrictions?.completed_sessions?.count ?? 0), 0);
  return { links, left: Math.max(0, run.capacity - taken) };
}

/** Same rule as `node scripts/stripe-course.mjs sync`. */
async function syncRun(run, env) {
  const { links, left } = await places(run, env);
  const open = run.status === 'on-sale' && left > 0;
  for (const l of links) {
    const sold = l.restrictions?.completed_sessions?.count ?? 0;
    const sell = open && !(run.retiredLinks ?? []).includes(l.id);
    if (sell && (!l.active || l.restrictions?.completed_sessions?.limit !== sold + left)) {
      await stripe(env, 'POST', `/v1/payment_links/${l.id}`, {
        active: 'true',
        'restrictions[completed_sessions][limit]': String(sold + left),
      });
    } else if (!sell && l.active) {
      await stripe(env, 'POST', `/v1/payment_links/${l.id}`, { active: 'false' });
    }
  }
}

/* ---------- Webhook ---------- */

async function webhook(request, env) {
  const body = await request.text();
  if (!(await verify(body, request.headers.get('Stripe-Signature') ?? '', env.STRIPE_WEBHOOK_SECRET))) {
    return new Response('Bad signature', { status: 400 });
  }
  const event = JSON.parse(body);
  // Bookings and refunds both change places left.
  const linkId = event.data?.object?.payment_link;
  if (event.type === 'checkout.session.completed' || event.type === 'charge.refunded') {
    const runs = await loadRuns(env);
    const touched = linkId ? runs.filter((r) => r.paymentLinks.includes(linkId)) : runs;
    for (const run of touched) await syncRun(run, env);
    await caches.default.delete(new Request(new URL('/places-v2', request.url).toString()));
  }
  return new Response('ok');
}

/** Stripe-Signature: t=timestamp,v1=hex(HMAC-SHA256(secret, `${t}.${body}`)) */
async function verify(body, header, secret) {
  if (!secret) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=')));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${t}.${body}`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  return sigs.some((s) => s.length === hex.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}
