"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Registers WebMCP tools (developer.chrome.com/docs/ai/webmcp) so AI agents
 * running in the visitor's browser can search the catalogue and open the
 * quote form. The read-only tools call this site's MCP endpoint (/mcp), so
 * they give the same answers as the server.
 *
 * Does nothing in browsers without WebMCP.
 */

type ModelContextTool = {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  execute: (input: Record<string, unknown>) => Promise<string>;
};

type ModelContext = {
  registerTool: (tool: ModelContextTool, options?: { signal?: AbortSignal }) => unknown;
  unregisterTool?: (name: string) => void;
};

declare global {
  interface Document {
    modelContext?: ModelContext;
  }
  interface Navigator {
    modelContext?: ModelContext;
  }
}

type ToolInfo = Omit<ModelContextTool, "execute">;

async function callMcp(method: string, params: Record<string, unknown> = {}) {
  const response = await fetch("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const message = await response.json();
  if (message.error) throw new Error(message.error.message);
  return message.result;
}

export default function WebMcpTools() {
  const router = useRouter();

  useEffect(() => {
    // document.modelContext is current; navigator.modelContext is the older name.
    const modelContext = document.modelContext ?? navigator.modelContext;
    if (!modelContext?.registerTool) return;

    const controller = new AbortController();
    const registered: string[] = [];
    let cancelled = false;

    const register = (tool: ModelContextTool) => {
      try {
        modelContext.registerTool(tool, { signal: controller.signal });
        registered.push(tool.name);
      } catch {
        // A tool with this name may already exist; skip it.
      }
    };

    register({
      name: "open_quote_form",
      title: "Open the quote request form",
      description:
        "Open Heijun's contact form to request a quote, optionally with a product category and product already selected. The visitor reviews and sends the form themselves.",
      inputSchema: {
        type: "object",
        properties: {
          category: {
            type: "string",
            description: "Category slug, e.g. 'linens-and-towels' (from list_product_categories).",
          },
          product: {
            type: "string",
            description: "Product slug, the last part of the product's page URL (from search_products).",
          },
        },
        additionalProperties: false,
      },
      execute: async ({ category, product }) => {
        const params = new URLSearchParams();
        if (typeof category === "string" && category) params.set("category", category);
        if (typeof product === "string" && product) params.set("product", product);
        const query = params.toString();
        router.push(`/contact${query ? `?${query}` : ""}`);
        return "Opened the quote request form. The visitor still needs to fill in their details and send it.";
      },
    });

    // The read-only catalogue tools come from the MCP server, so the two never drift apart.
    callMcp("tools/list")
      .then(({ tools }: { tools: ToolInfo[] }) => {
        if (cancelled) return;
        for (const tool of tools) {
          register({
            ...tool,
            execute: async (input) => {
              const result = await callMcp("tools/call", {
                name: tool.name,
                arguments: input ?? {},
              });
              return (result.content as { text: string }[])
                .map((part) => part.text)
                .join("\n");
            },
          });
        }
      })
      .catch(() => {
        // The catalogue tools are optional; the page works without them.
      });

    return () => {
      cancelled = true;
      controller.abort();
      // Browsers that predate the abort signal need an explicit unregister.
      for (const name of registered) {
        try {
          modelContext.unregisterTool?.(name);
        } catch {
          // Already gone.
        }
      }
    };
  }, [router]);

  return null;
}
