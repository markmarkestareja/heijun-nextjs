import { SITE_URL } from "@/lib/site";

// A route handler instead of app/robots.ts, because the metadata version has
// no way to add the Content-Signal line.
export const dynamic = "force-static";

// Content Signals (contentsignals.org): search engines and AI answers may use
// the site; training AI models on it is not allowed.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no";

export function GET() {
  const body = `User-agent: *
Content-Signal: ${CONTENT_SIGNAL}
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
