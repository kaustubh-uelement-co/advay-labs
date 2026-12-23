# Advay Labs website redesign concept

Unofficial design concept built with Next.js (App Router), React and TypeScript.

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things are

| Path              | What it holds                                                               |
| ----------------- | --------------------------------------------------------------------------- |
| `app/*/page.tsx`  | One file per page: Home, SQPU256, Research, Evidence, Tvarit, Team, Contact |
| `app/globals.css` | All styling. Colours and the metallic gold are at the top, in `:root`       |
| `components/`     | Header, footer, logo and the interactive pieces                             |
| `lib/content.ts`  | Plans, evidence classes, system layers and stage notes                      |
| `lib/site.ts`     | Navigation, email address and links to the live site                        |
| `next.config.ts`  | Redirects from old addresses such as `/pricing` and `/company`              |

## Before going live

- Get Advay Labs' approval for the content and the revised logo.
- Remove the concept notices in `app/layout.tsx` and `components/Footer.tsx`.
- Remove the `robots` setting in `app/layout.tsx`, which keeps the site out of search results.
- Add legal pages. The footer links to the current site's policies.
- The contact form opens the visitor's email app. Connect a mail service if you want it to send directly.
- Recheck Tvarit prices in `lib/content.ts`.
