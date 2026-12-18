import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Identity of the read-only MCP server at /mcp (see app/mcp/route.ts). */
export const MCP_SERVER_INFO = {
  name: "com.heijunhotelsup/catalogue",
  title: "Heijun Hotel Supply catalogue",
  version: "1.0.0",
  description:
    "Search Heijun's hotel supply catalogue and get branch contact details.",
  websiteUrl: SITE_URL,
};

export const MCP_SERVER_INSTRUCTIONS = `${SITE_NAME} is a wholesale hotel supplier in the Philippines. Use search_products to find items, list_product_categories to browse, and get_contact_info for branch addresses and phone numbers. Prices are not published: send buyers to the quote link each result includes.`;

/**
 * The MCP Server Card, served at /mcp/server-card and
 * /.well-known/mcp/server-card.json. It follows the Server Card schema
 * (static.modelcontextprotocol.io/schemas/v1/server-card.schema.json) and
 * also carries the serverInfo, endpoint and capabilities fields that
 * earlier drafts and some checkers look for.
 */
export function mcpServerCard(origin: string) {
  const endpoint = `${origin}/mcp`;
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: MCP_SERVER_INFO.name,
    title: MCP_SERVER_INFO.title,
    version: MCP_SERVER_INFO.version,
    description: MCP_SERVER_INFO.description,
    websiteUrl: origin,
    icons: [
      {
        src: `${origin}/images/logo/heijun-emblem.webp`,
        mimeType: "image/webp",
      },
    ],
    remotes: [
      {
        type: "streamable-http",
        url: endpoint,
        supportedProtocolVersions: ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26"],
      },
    ],
    serverInfo: {
      name: MCP_SERVER_INFO.name,
      title: MCP_SERVER_INFO.title,
      version: MCP_SERVER_INFO.version,
    },
    endpoint,
    transport: { type: "streamable-http", endpoint },
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
  };
}
