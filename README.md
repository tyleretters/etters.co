# etters.co

Tiny Cloudflare Worker that 301-redirects `etters.co` and `www.etters.co` to `https://nor.the-rn.info/rm_ation/<path>`. Folded out of `northern-information-sentinel` during the 2026-05 Workers migration.

## Deploy

Automatic on push to `main` via GitHub Actions (`.github/workflows/deploy.yml`). The workflow runs `wrangler deploy`, which uploads `worker/index.js` and reaffirms the route bindings declared in `wrangler.jsonc`.

Required GitHub Actions secret: `CLOUDFLARE_API_TOKEN`, scoped to the `etters.co` zone with Workers Scripts: Edit.
