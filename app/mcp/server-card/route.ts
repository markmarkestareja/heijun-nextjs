import { mcpServerCard } from "@/lib/mcp";
import { SITE_URL } from "@/lib/site";

/**
 * MCP Server Card. Also served at /.well-known/mcp/server-card.json through a
 * rewrite in next.config.ts.
 */
export function GET(request: Request) {
  // Use the address the visitor used, so the card also works on preview
  // domains; fall back to the live domain.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host ?? "");
  const origin =
    host && /^[a-z0-9.-]+(:\d+)?$/i.test(host)
      ? `${local ? "http" : "https"}://${host}`
      : SITE_URL;

  return Response.json(mcpServerCard(origin), {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
