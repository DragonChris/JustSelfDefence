/**
 * Cloudflare Worker: live place counts for the website.
 * GET / → { "<first-session event id>": { "capacity": 14, "left": 6, "waitingList": false }, ... }
 *
 * Keeps the Bookwhen API key private (a Worker secret) and caches for 2 minutes,
 * so visitors never hit Bookwhen directly. See worker/README.md to deploy.
 */
const CACHE_SECONDS = 120;

export default {
  async fetch(request, env, ctx) {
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
    const cacheKey = new Request(new URL('/places-v1', request.url).toString());
    let res = await cache.match(cacheKey);
    if (!res) {
      try {
        res = new Response(JSON.stringify(await loadPlaces(env.BOOKWHEN_API_KEY)), {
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

async function loadPlaces(apiKey) {
  if (!apiKey) throw new Error('BOOKWHEN_API_KEY secret is not set');
  const auth = 'Basic ' + btoa(`${apiKey}:`);
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  let next = `https://api.bookwhen.com/v2/events?include=tickets&filter[from]=${today}`;
  const places = {};
  for (let page = 0; next && page < 20; page++) {
    const r = await fetch(next, { headers: { Authorization: auth, Accept: 'application/json' } });
    if (!r.ok) throw new Error(`Bookwhen ${r.status}`);
    const body = await r.json();
    const tickets = new Map((body.included ?? []).filter((x) => x.type === 'ticket').map((t) => [t.id, t]));
    for (const e of body.data) {
      const a = e.attributes;
      let capacity = a.attendee_limit ?? null;
      let taken = a.attendee_count ?? 0;
      if (capacity == null) {
        const ts = (e.relationships?.tickets?.data ?? []).map((ref) => tickets.get(ref.id)).filter((t) => t?.attributes.number_issued != null);
        if (ts.length) {
          capacity = ts.reduce((n, t) => n + Number(t.attributes.number_issued), 0);
          taken = ts.reduce((n, t) => n + Number(t.attributes.number_taken ?? 0), 0);
        }
      }
      places[e.id] = { capacity, left: capacity == null ? null : Math.max(0, capacity - taken), waitingList: !!a.waiting_list };
    }
    next = body.links?.next;
  }
  return places;
}
