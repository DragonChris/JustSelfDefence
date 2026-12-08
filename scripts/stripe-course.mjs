#!/usr/bin/env node
/**
 * Stripe side of the course-run modules (src/data/runs/*.json).
 *
 *   node scripts/stripe-course.mjs new <id> [options]   Write a new run module (no Stripe calls)
 *   node scripts/stripe-course.mjs publish <id>          Create product, prices and Payment Links
 *                                                        for tickets that don't have one; write the
 *                                                        ids back into the module
 *   node scripts/stripe-course.mjs sync [id]             Keep each link's place limit in step with
 *                                                        the places left; switch links off when the
 *                                                        run is full, closed or cancelled
 *   node scripts/stripe-course.mjs status [id]           Show places taken per run and ticket
 *
 * Needs STRIPE_SECRET_KEY (or a restricted key with write access to Products, Prices and
 * Payment Links) for publish/sync/status. Add --dry-run to print what would be sent to Stripe.
 *
 * `new` options (all optional except --course and --start):
 *   --course level-1|one-day-course|level-2
 *   --start 2027-01-10T10:30   first class, UK local time
 *   --end 11:30                end time of each class (default: course default)
 *   --weeks 10                 number of weekly classes (default: course default)
 *   --capacity 14
 *   --ticket "full:Full course:9000:All 10 weeks, paid in full."   (repeatable: id:name:pence:description)
 *   --note "Sundays from 10 January 2027."
 *   --status draft|on-sale     (default draft until published)
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const runsDir = join(root, 'src/data/runs');
const SITE_URL = (process.env.SITE_URL ?? 'https://dragonchris.github.io/JustSelfDefence').replace(/\/$/, '');
const KEY = process.env.STRIPE_SECRET_KEY?.trim();
const API = (process.env.STRIPE_API_BASE ?? 'https://api.stripe.com').replace(/\/$/, '');
const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const FLAGS = new Set(['--dry-run']);
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && !FLAGS.has(args[i - 1])));
const [cmd, id] = positional;

/** Defaults per course, so a new run needs only a course and a start. Keep in step with src/data/courses.ts. */
const COURSES = {
  'level-1': {
    name: '10 Week Course · Level 1',
    weeks: 10,
    minutes: 60,
    capacity: 14,
    tickets: [
      { id: 'full', name: 'Full course', price: 9000, description: 'All 10 weeks, paid in full.' },
      {
        id: 'deposit',
        name: 'Deposit',
        price: 1000,
        description: 'Secures your place for all 10 weeks. Week 1 is free, then it’s £10 a week: £90 in total, deposit included. Refundable until the week before the course starts.',
      },
    ],
  },
  'one-day-course': {
    name: 'Essentials Course · Level 1',
    weeks: 1,
    minutes: 240,
    capacity: 14,
    tickets: [
      { id: 'full', name: 'Essentials Course', price: 4500, description: 'The full four-hour course, paid in full.' },
      {
        id: 'deposit',
        name: 'Deposit',
        price: 1000,
        description: 'Secures your place on the four-hour course. Pay the rest on the day. Refundable until the week before the course.',
      },
    ],
  },
  'level-2': {
    name: '10 Week Course · Level 2',
    weeks: 10,
    minutes: 60,
    capacity: 12,
    tickets: [
      {
        id: 'class',
        name: 'First class',
        price: 1000,
        description: 'Books your place and pays for your first class. After that it’s £10 a class, paid at the start of each class. Level 2 runs once enough people sign up; if it doesn’t run, you get a full refund.',
      },
    ],
  },
};

const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const opts = (name) => args.flatMap((a, i) => (a === `--${name}` ? [args[i + 1]] : []));
const die = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

/* ---------- Files ---------- */

const fileFor = (runId) => join(runsDir, `${runId}.json`);
const readRun = (runId) => {
  if (!existsSync(fileFor(runId))) die(`No module ${fileFor(runId)}`);
  return JSON.parse(readFileSync(fileFor(runId), 'utf8'));
};
const writeRun = (run) => writeFileSync(fileFor(run.id), JSON.stringify(run, null, 2) + '\n');
const allRunIds = () => readdirSync(runsDir).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));

/* ---------- Stripe ---------- */

/** Stripe wants form encoding with bracketed keys: a[b][0][c]=1 */
function encode(obj, prefix = '', out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v !== null && typeof v === 'object') encode(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

let fakeId = 0;
async function stripe(method, path, body) {
  if (DRY) {
    console.log(`  [dry-run] ${method} ${path}${body ? '\n    ' + decodeURIComponent(encode(body).toString()).replace(/&/g, '\n    ') : ''}`);
    const n = ++fakeId;
    return { id: `${path.split('/')[2].replace(/s$/, '')}_dry${n}`, url: `https://buy.stripe.com/test_dry${n}`, active: true, restrictions: { completed_sessions: { count: 0, limit: 1 } } };
  }
  if (!KEY) die('Set STRIPE_SECRET_KEY (or use --dry-run).');
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${KEY}`,
      ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
    },
    body: body ? encode(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) die(`Stripe ${method} ${path}: ${json.error?.message ?? res.status}`);
  return json;
}

const getLink = (linkId) => stripe('GET', `/v1/payment_links/${linkId}`);

/* ---------- Helpers ---------- */

const pad = (n) => String(n).padStart(2, '0');
/** Add days/minutes to a "YYYY-MM-DDTHH:mm" local time, staying in local time. */
function addLocal(local, { days = 0, minutes = 0 }) {
  const d = new Date(`${local}:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  d.setUTCMinutes(d.getUTCMinutes() + minutes);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}
const longDate = (local) =>
  new Date(`${local}:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const money = (p) => `£${(p / 100).toFixed(p % 100 ? 2 : 0)}`;
const runName = (run) => `${run.title ?? COURSES[run.course]?.name ?? run.course} · starts ${longDate(run.sessions[0].start)}`;

async function placesFor(run) {
  const counts = {};
  for (const t of run.tickets) {
    if (!t.stripe?.paymentLinkId) continue;
    const link = await getLink(t.stripe.paymentLinkId);
    counts[t.id] = { link, count: link.restrictions?.completed_sessions?.count ?? 0 };
  }
  const taken = (run.bookedOffline ?? 0) + Object.values(counts).reduce((n, c) => n + c.count, 0);
  return { counts, taken, left: Math.max(0, run.capacity - taken) };
}

/* ---------- Commands ---------- */

async function cmdNew() {
  if (!id) die('Usage: new <id> --course <course> --start YYYY-MM-DDTHH:mm');
  if (!/^[a-z0-9-]+$/.test(id) || id === 'confirmed') die('id must be lower-case letters, digits and dashes, e.g. 2027-04-level-1');
  if (existsSync(fileFor(id))) die(`${fileFor(id)} already exists`);
  const course = opt('course');
  const def = COURSES[course];
  if (!def) die(`--course must be one of ${Object.keys(COURSES).join(', ')}`);
  const start = opt('start');
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(start ?? '')) die('--start must look like 2027-01-10T10:30 (UK local time)');
  const weeks = Number(opt('weeks') ?? def.weeks);
  const endTime = opt('end');
  const minutes = endTime
    ? (() => {
        const [h, m] = endTime.split(':').map(Number);
        const [sh, sm] = start.slice(11).split(':').map(Number);
        return h * 60 + m - (sh * 60 + sm);
      })()
    : def.minutes;
  if (!(minutes > 0)) die('--end must be after the start time');
  const tickets = opts('ticket').length
    ? opts('ticket').map((s) => {
        const [tid, name, price, ...desc] = s.split(':');
        if (!tid || !name || !/^\d+$/.test(price ?? '')) die(`--ticket "${s}" must be id:name:pence[:description]`);
        return { id: tid, name, price: Number(price), ...(desc.length ? { description: desc.join(':') } : {}) };
      })
    : def.tickets;
  const sessions = Array.from({ length: weeks }, (_, i) => {
    const s = addLocal(start, { days: i * 7 });
    return { start: s, end: addLocal(s, { minutes }) };
  });
  const run = {
    id,
    course,
    status: opt('status') ?? 'draft',
    capacity: Number(opt('capacity') ?? def.capacity),
    bookedOffline: 0,
    waitingList: true,
    ...(opt('note') ? { note: opt('note') } : {}),
    sessions,
    tickets,
  };
  if (DRY) return console.log(JSON.stringify(run, null, 2));
  writeRun(run);
  console.log(`✓ Wrote ${fileFor(id)}`);
  console.log(`  ${runName(run)} · ${weeks} session(s) · ${run.capacity} places · ${tickets.map((t) => `${t.name} ${money(t.price)}`).join(', ')}`);
}

async function cmdPublish() {
  if (!id) die('Usage: publish <id>');
  const run = readRun(id);
  if (run.status === 'cancelled') die('Run is cancelled; set "status" to "on-sale" first if that is a mistake.');
  const name = runName(run);
  console.log(`Publishing ${name}`);

  let productId = run.tickets.find((t) => t.stripe?.productId)?.stripe.productId;
  if (!productId) {
    const product = await stripe('POST', '/v1/products', {
      name,
      description: `${run.sessions.length > 1 ? `${run.sessions.length} sessions` : 'One session'} at ${run.location?.name ?? 'Swillington Village Hall'}. Just Self Defence.`,
      metadata: { run_id: run.id, course: run.course },
    });
    productId = product.id;
    console.log(`  ✓ product ${productId}`);
  }

  const { left } = await placesFor(run);
  for (const t of run.tickets) {
    if (t.stripe?.paymentLinkId || t.retired) {
      console.log(`  · ${t.name}: ${t.retired ? 'retired' : `already has ${t.stripe.paymentLinkId}`}`);
      continue;
    }
    const price = t.stripe?.priceId ? { id: t.stripe.priceId } : await stripe('POST', '/v1/prices', {
      product: productId,
      currency: 'gbp',
      unit_amount: t.price,
      nickname: `${run.id} · ${t.name}`,
      metadata: { run_id: run.id, ticket_id: t.id },
    });
    const link = await stripe('POST', '/v1/payment_links', {
      line_items: [{ price: price.id, quantity: 1 }],
      metadata: { run_id: run.id, ticket_id: t.id },
      after_completion: { type: 'redirect', redirect: { url: `${SITE_URL}/book/confirmed?run=${run.id}` } },
      phone_number_collection: { enabled: true },
      name_collection: { individual: { enabled: true, optional: false } },
      custom_fields: [
        {
          key: 'medical',
          label: { type: 'custom', custom: 'Injuries or medical conditions?' },
          type: 'text',
          optional: true,
        },
      ],
      custom_text: { submit: { message: `${t.name} · ${name}` } },
      restrictions: { completed_sessions: { limit: Math.max(1, left) } },
      inactive_message: 'Sorry, this course is now fully booked or booking has closed. See other dates on our website.',
      submit_type: 'book',
    });
    t.stripe = { productId, priceId: price.id, paymentLinkId: link.id, url: link.url };
    console.log(`  ✓ ${t.name} ${money(t.price)} → ${link.url}`);
  }
  if (run.status === 'draft') run.status = 'on-sale';
  if (DRY) return console.log('\n[dry-run] module not changed.');
  writeRun(run);
  console.log(`✓ Updated ${fileFor(run.id)} (status: ${run.status})`);
  await syncRun(run);
}

async function syncRun(run) {
  const { counts, taken, left } = await placesFor(run);
  const open = run.status === 'on-sale' && left > 0;
  for (const t of run.tickets) {
    const c = counts[t.id];
    if (!c) continue;
    const want = open && !t.retired ? { active: true, restrictions: { completed_sessions: { limit: c.count + left } } } : { active: false };
    const has = c.link.active === want.active && (!want.active || c.link.restrictions?.completed_sessions?.limit === c.count + left);
    if (has) continue;
    await stripe('POST', `/v1/payment_links/${t.stripe.paymentLinkId}`, want);
    console.log(`  ↻ ${run.id} ${t.name}: ${want.active ? `limit ${c.count + left} (${c.count} sold)` : 'switched off'}`);
  }
  return { taken, left };
}

async function cmdSync() {
  for (const runId of id ? [id] : allRunIds()) {
    const run = readRun(runId);
    if (!run.tickets.some((t) => t.stripe?.paymentLinkId)) continue;
    const { taken, left } = await syncRun(run);
    console.log(`✓ ${runId}: ${taken}/${run.capacity} taken, ${left} left (${run.status})`);
  }
}

async function cmdStatus() {
  for (const runId of id ? [id] : allRunIds()) {
    const run = readRun(runId);
    const { counts, taken, left } = await placesFor(run);
    console.log(`${runId} · ${run.status} · ${taken}/${run.capacity} taken · ${left} left`);
    for (const t of run.tickets) {
      const c = counts[t.id];
      console.log(`  ${t.name.padEnd(20)} ${money(t.price).padStart(6)}  ${c ? `${c.count} sold · ${c.link.active ? 'on' : 'off'} · ${t.stripe.url}` : 'not published'}`);
    }
    if (run.bookedOffline) console.log(`  Booked offline: ${run.bookedOffline}`);
  }
}

const commands = { new: cmdNew, publish: cmdPublish, sync: cmdSync, status: cmdStatus };
if (!commands[cmd]) {
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^#!.*\n\/\*\*?/, '').replace(/^ \* ?/gm, ''));
  process.exit(cmd ? 1 : 0);
}
await commands[cmd]();
