<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project facts

- **Compost comes out of the grant.** The £4,999.62 grant is a hard cap. Compost's fee is 3% of the whole grant (£149.99), not of what's spent, and is deducted from the last 25% instalment, so nothing is taken before then. That leaves £4,849.63 to spend. The figures are in `src/lib/budget.ts`.
- **No Supabase `service_role` key.** This is deliberate. Don't add one for new features, including automation such as backups; find another way.
- **No Supabase settings on this machine.** There is no `.env.local`, so signed-in pages fail locally. Check changes with `npx tsc --noEmit`, `npx eslint <files>` and `npx next build`, and say that the UI wasn't checked visually.
