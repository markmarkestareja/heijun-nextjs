import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

// Points agents at llms.txt and at the page's Markdown version (see proxy.ts).
const agentLinks = (markdownPath: string) => [
  {
    key: "Link",
    value: `</llms.txt>; rel="describedby"; type="text/plain", <${markdownPath}>; rel="alternate"; type="text/markdown"`,
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/", headers: agentLinks("/index.md") },
      { source: "/:page(about|contact|terms)", headers: agentLinks("/:page.md") },
      { source: "/product/:category", headers: agentLinks("/product/:category.md") },
      {
        source: "/product/:category/:slug",
        headers: agentLinks("/product/:category/:slug.md"),
      },
    ];
  },
  async rewrites() {
    return [
      // MCP Server Card at the well-known address agents check first.
      { source: "/.well-known/mcp/server-card.json", destination: "/mcp/server-card" },
    ];
  },
  // Keep URLs from the old PHP site (heijunhotelsup.com) working after the switch.
  async redirects() {
    return [
      // One address for the site: send every www page to the same page on non-www.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.heijunhotelsup.com" }],
        destination: "https://heijunhotelsup.com/:path*",
        permanent: true,
      },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      // The old site's other public files (from the public_html backup).
      // It had no product pages: products were the PDFs in /assets/pdf, which still exist.
      { source: "/default.php", destination: "/", permanent: true },
      { source: "/sendEmail.php", destination: "/contact", permanent: true },
      // Old logo and favicon, used as the share image in other sites' link previews.
      ...["/assets/img/logo/emblem.png", "/assets/logo/emblem.png"].map((source) => ({
        source,
        destination: "/images/logo/heijun-emblem.webp",
        permanent: true,
      })),
      // The branch pages were removed; send their old URLs to the contact page.
      { source: "/locations/:path*", destination: "/contact", permanent: true },
      // Dispensers now live only under Housekeeping.
      {
        source: "/product/lobby-products/hotel-dispensers",
        destination: "/product/housekeeping/hotel-dispensers",
        permanent: true,
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  org: "self-employed-y7o",
  project: "heijun-nextjs",
  // Set at build time in production so Sentry can show readable stack traces.
  // Without it the build still works and skips the source map upload.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  widenClientFileUpload: true,
  silent: !process.env.CI,
  bundleSizeOptimizations: { excludeDebugStatements: true },
});
