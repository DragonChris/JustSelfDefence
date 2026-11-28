# Live places Worker (optional)

The site already shows places left as of its last build (rebuilt hourly). This Worker makes the
count refresh in the visitor's browser every minute, with the Bookwhen API key kept private.

Free Cloudflare account needed. One-off setup:

```bash
cd worker
npx wrangler login
npx wrangler secret put BOOKWHEN_API_KEY   # paste the Bookwhen API token
npx wrangler deploy                        # prints https://jsd-places.<you>.workers.dev
```

Then put that URL in `livePlacesUrl` in `src/config.ts` and push. When the site moves to its own
domain, add it to `ALLOWED_ORIGINS` in `wrangler.toml` and run `npx wrangler deploy` again.
