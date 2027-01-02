import * as Sentry from "@sentry/nextjs";
import { AGENT_TOOLS, findAgentTool, PRICING_NOTE } from "@/lib/agent-content";
import { MCP_SERVER_INSTRUCTIONS, MCP_SERVER_INFO } from "@/lib/mcp";

/**
 * A small, read-only MCP server (Streamable HTTP, JSON responses, no
 * sessions) with the catalogue tools from lib/agent-content.ts. It answers
 * both the 2026-07-28 protocol (no handshake, `server/discover`) and the
 * earlier versions that start with `initialize`.
 *
 * It only reads the public catalogue: there are no prices, orders or personal
 * data behind it, so it needs no sign-in.
 */

const STATELESS_VERSIONS = ["2026-07-28"];
const HANDSHAKE_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const SUPPORTED_VERSIONS = [...STATELESS_VERSIONS, ...HANDSHAKE_VERSIONS];

const UNSUPPORTED_PROTOCOL_VERSION = -32022;

type JsonRpcId = string | number | null;
type JsonRpcMessage = {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown> & { _meta?: Record<string, unknown> };
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id",
};

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { ...CORS_HEADERS, "Cache-Control": "no-store" },
  });
}

const ok = (id: JsonRpcId, result: Record<string, unknown>, version?: string) => ({
  jsonrpc: "2.0",
  id,
  result: {
    resultType: "complete",
    ...result,
    ...(version &&
      STATELESS_VERSIONS.includes(version) && {
        _meta: { "io.modelcontextprotocol/serverInfo": MCP_SERVER_INFO },
      }),
  },
});

const fail = (id: JsonRpcId, code: number, message: string, data?: unknown) => ({
  jsonrpc: "2.0",
  id,
  error: { code, message, ...(data !== undefined && { data }) },
});

const capabilities = { tools: { listChanged: false } };

const toolList = AGENT_TOOLS.map(({ name, title, description, inputSchema }) => ({
  name,
  title,
  description,
  inputSchema,
  annotations: { readOnlyHint: true, openWorldHint: false, idempotentHint: true },
}));

function handle(message: JsonRpcMessage, headerVersion: string | null) {
  const id = message.id ?? null;
  const params = message.params ?? {};
  const metaVersion = params._meta?.["io.modelcontextprotocol/protocolVersion"];
  const version =
    typeof metaVersion === "string" ? metaVersion : (headerVersion ?? undefined);

  if (version && !SUPPORTED_VERSIONS.includes(version) && message.method !== "initialize") {
    return fail(id, UNSUPPORTED_PROTOCOL_VERSION, "Unsupported protocol version", {
      supported: SUPPORTED_VERSIONS,
      requested: version,
    });
  }

  switch (message.method) {
    case "initialize": {
      const requested = String(params.protocolVersion ?? "");
      return ok(id, {
        protocolVersion: HANDSHAKE_VERSIONS.includes(requested)
          ? requested
          : HANDSHAKE_VERSIONS[0],
        capabilities,
        serverInfo: MCP_SERVER_INFO,
        instructions: MCP_SERVER_INSTRUCTIONS,
      });
    }
    case "server/discover":
      return ok(
        id,
        {
          supportedVersions: SUPPORTED_VERSIONS,
          capabilities,
          serverInfo: MCP_SERVER_INFO,
          instructions: MCP_SERVER_INSTRUCTIONS,
          ttlMs: 3_600_000,
          cacheScope: "public",
        },
        version,
      );
    case "ping":
      return ok(id, {}, version);
    case "tools/list":
      return ok(id, { tools: toolList, ttlMs: 3_600_000, cacheScope: "public" }, version);
    case "tools/call": {
      const tool = findAgentTool(String(params.name ?? ""));
      if (!tool) return fail(id, -32602, `Unknown tool: ${String(params.name)}`);
      const args =
        params.arguments && typeof params.arguments === "object"
          ? (params.arguments as Record<string, unknown>)
          : {};
      try {
        return ok(id, { content: [{ type: "text", text: tool.run(args) }], isError: false }, version);
      } catch (err) {
        Sentry.captureException(err, { tags: { feature: "mcp-tool" } });
        return ok(
          id,
          { content: [{ type: "text", text: "The tool failed. Please try again." }], isError: true },
          version,
        );
      }
    }
    case "resources/list":
      return ok(id, { resources: [], ttlMs: 3_600_000, cacheScope: "public" }, version);
    case "prompts/list":
      return ok(id, { prompts: [], ttlMs: 3_600_000, cacheScope: "public" }, version);
    default:
      return fail(id, -32601, `Method not found: ${String(message.method)}`);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(fail(null, -32700, "Parse error"), 400);
  }

  const headerVersion = request.headers.get("mcp-protocol-version");
  const messages = (Array.isArray(body) ? body : [body]) as JsonRpcMessage[];
  const responses = messages
    // Notifications (no id) get no answer.
    .filter((m) => m && typeof m === "object" && m.id !== undefined && m.method)
    .map((m) => handle(m, headerVersion));

  if (responses.length === 0) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  const single = !Array.isArray(body);
  const response = single ? responses[0] : responses;
  const badVersion =
    single && "error" in responses[0] && responses[0].error.code === UNSUPPORTED_PROTOCOL_VERSION;
  return json(response, badVersion ? 400 : 200);
}

// No server-to-client stream: this server never sends anything unprompted.
export function GET() {
  return new Response(
    `This is ${MCP_SERVER_INFO.title}'s MCP endpoint. Send JSON-RPC requests with POST. ${PRICING_NOTE}`,
    {
      status: 405,
      headers: { ...CORS_HEADERS, Allow: "POST, OPTIONS", "Content-Type": "text/plain; charset=utf-8" },
    },
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
