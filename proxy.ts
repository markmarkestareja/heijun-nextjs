import { NextResponse, type NextRequest } from "next/server";

/**
 * Serves the Markdown version of a page (app/md) to AI agents that ask for it,
 * either with an `Accept: text/markdown` header or by adding `.md` to the
 * path (/index.md is the homepage). Every other request passes straight
 * through.
 */

/** Quality value of a media type in an Accept header, or 0 if absent. */
function quality(accept: string, type: string) {
  for (const part of accept.split(",")) {
    const [media, ...params] = part.trim().toLowerCase().split(";");
    if (media.trim() !== type) continue;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return q ? Number(q.slice(2)) || 0 : 1;
  }
  return 0;
}

function prefersMarkdown(accept: string | null) {
  if (!accept) return false;
  const markdown = quality(accept, "text/markdown");
  return markdown > 0 && markdown >= quality(accept, "text/html");
}

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (pathname.endsWith(".md")) {
    const page = pathname === "/index.md" ? "" : pathname.slice(0, -3);
    return NextResponse.rewrite(new URL(`/md${page}`, request.url));
  }

  if (prefersMarkdown(request.headers.get("accept"))) {
    return NextResponse.rewrite(
      new URL(`/md${pathname === "/" ? "" : pathname}`, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  // Skip assets, Next.js internals and the routes that are already plain text.
  matcher: [
    "/((?!_next/|images/|assets/|pdf/|api/|mcp|md/|md$|\\.well-known/|favicon\\.ico|llms\\.txt|robots\\.txt|sitemap\\.xml).*)",
  ],
};
