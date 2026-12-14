# Production deployment

Site: https://portfolio.lethanhkha.id.vn/

The portfolio is hosted as static assets on Cloudflare Workers, project
`lethanhkha-portfolio`, connected to GitHub repository
`lethanhkha/lethanhkha-portfolio`. Production builds follow branch `main`.

- Root directory: `/`
- Build command: `npm run build`
- Deploy command: `npx wrangler@4 deploy`
- Static output: `dist/`, configured in `wrangler.jsonc`
- Custom domain: `portfolio.lethanhkha.id.vn`, managed in Cloudflare's Domains tab
- No backend, database, environment secrets, or VPS process is required.

## Updates

Build and verify locally, commit changes, and push to `main`. Watch the new
Cloudflare build until it is Ready; verify the production URL and changed behavior.
Use the Cloudflare deployment history to select a previous successful version if
a rollback is necessary. Do not change other applications or DNS records.

Initial production release was verified on December 14, 2026: HTTPS returned 200,
the canonical/robots/sitemap pointed to the production domain, and the live
carousel, project dialog, quick selection, and Vietnamese language switch worked.

VPS documentation in `T:/VPS_Backups` was consulted before deployment. Its
existing services and backups were not modified.
