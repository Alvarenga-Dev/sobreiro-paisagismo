## Context

See [proposal.md](proposal.md) for the post-hosting motivation. The current
origin resolver prefers `NEXT_PUBLIC_SITE_URL`, then
`VERCEL_PROJECT_PRODUCTION_URL`, then the request host. The robots and sitemap
routes already derive absolute URLs from this resolver, and the sitemap is
derived from published catalog entries.

## Goals / Non-Goals

**Goals:**
- Pin all production search URLs to the official domain after it is confirmed.
- Verify the deployed crawler files and representative page metadata.
- Record the chosen origin and verification result in project documentation.

**Non-Goals:**
- Choose or buy the domain, configure DNS, or provision hosting.
- Add local-business schema, service pages, analytics, or Search Console
  properties.
- Publish the domain before the owner confirms its canonical `www` policy.

## Decisions

- Use `NEXT_PUBLIC_SITE_URL` as the authoritative production origin because the
  deployment must prefer the purchased public domain over request and preview
  hosts. Set it to the HTTPS origin only, with no path.
- Configure the variable in the production build environment and rebuild or
  redeploy after setting it. Next.js may inline `NEXT_PUBLIC_` values during the
  build, so a runtime-only change may not update generated metadata.
- Keep the existing Vercel and request-host fallbacks for local development and
  environments where the official production host is not yet configured.
- Validate that HTTP and any alternate host redirect to the selected canonical
  host at the hosting layer; robots and sitemap should not decide redirect
  policy.
- Verify `/robots.txt`, `/sitemap.xml`, canonical tags, and social URLs on the
  deployed domain. The sitemap remains derived from the catalog and excludes
  drafts and category query variants.

## Risks / Trade-offs

- **The domain or `www` choice is wrong** → wait for explicit confirmation and
  verify the chosen host resolves over HTTPS before configuring production.
- **The environment value is set after the build** → trigger a new production
  build and deployment before rechecking the endpoints.
- **An alias remains indexable as a separate origin** → verify the hosting
  redirect and confirm generated canonical values from both the primary domain
  and aliases.
