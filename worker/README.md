# Places Worker (optional, recommended once a course has more than one ticket type)

The site already shows places left as of its last build (rebuilt hourly), and the hourly deploy
keeps Stripe's per-ticket limits in step. This Worker does both **instantly**:

- `GET /` gives live counts; the site refreshes "N places left" every minute.
- `POST /stripe` is a Stripe webhook. After every booking (or refund) it updates each ticket's
  Payment Link limit, and switches the links off when the course is full. That closes the small
  window where, say, the last place could be sold as both a Full course and a Deposit ticket.

Free Cloudflare account needed. One-off setup:

```bash
cd worker
npx wrangler login
npx wrangler secret put STRIPE_SECRET_KEY      # restricted key: Payment Links write
npx wrangler deploy                            # prints https://jsd-places.<you>.workers.dev
```

Then in Stripe → Developers → Webhooks → Add endpoint:
URL `https://jsd-places.<you>.workers.dev/stripe`, events `checkout.session.completed` and
`charge.refunded`. Copy its signing secret and run:

```bash
npx wrangler secret put STRIPE_WEBHOOK_SECRET  # whsec_...
```

Finally put the Worker URL in `livePlacesUrl` in `src/config.ts` and push. When the site moves to
its own domain, update `ALLOWED_ORIGINS` and `RUNS_URL` in `wrangler.toml` and run `npx wrangler deploy`.
