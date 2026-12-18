import { pageMarkdown } from "@/lib/agent-content";
import { SITE_URL } from "@/lib/site";

/**
 * Markdown versions of the pages, for AI agents. proxy.ts sends requests here
 * when they ask for `Accept: text/markdown` or for a `.md` URL
 * (e.g. /index.md, /about.md, /product/housekeeping.md).
 */
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path = [] } = await params;
  const pagePath = `/${path.join("/")}`;
  const markdown = pageMarkdown(pagePath);

  if (markdown === null) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }

  const canonical = `${SITE_URL}${pagePath === "/" ? "" : pagePath}`;
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      // The Markdown can share a URL with the HTML page, so shared caches
      // must not keep it and hand it to browsers.
      "Cache-Control": "private, no-cache",
      Link: `<${canonical}>; rel="canonical", </llms.txt>; rel="describedby"; type="text/plain"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
