# Archived FAQ page

The FAQ is offline until the client confirms the answers marked CONFIRM in
`data/Faq.ts`. The underscore keeps this folder out of routing.

To bring it back:
1. Fill in every CONFIRM in `data/Faq.ts`.
2. Rename this folder back to `app/faq`.
3. Re-add the `/faq` entry in `app/sitemap.ts`, the FAQ link in
   `components/Footer.tsx` and the FAQ line in `app/llms.txt/route.ts`.
