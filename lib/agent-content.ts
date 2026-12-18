/**
 * Content for AI agents: the Markdown versions of pages (served when a client
 * sends `Accept: text/markdown` or asks for a `.md` URL), llms.txt, and the
 * read-only catalogue tools behind /mcp and the in-browser WebMCP tools.
 *
 * Everything here is built from the same data as the HTML pages, so it never
 * says anything the site itself doesn't.
 */
import type { Product, ProductCategory } from "@/types/product";
import {
  isProductCategory,
  productCategoryInfo,
  productsByCategory,
} from "@/data/Products";
import { BRANCHES } from "@/lib/business";
import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { termsMarkdown } from "@/lib/terms";

export const SUMMARY =
  "Heijun Hotel Supply & General Merchandise is a wholesale supplier of hotel supplies in the Philippines. It sells hotel amenities, linens and towels, guest room supplies, housekeeping equipment, lobby products, restaurant supplies and leather accessories to hotels, resorts, inns and restaurants, from branches in Angeles City (Pampanga) and Boracay (Aklan).";

export const PRICING_NOTE =
  "Heijun sells wholesale on quotation: prices depend on quantity, customization and delivery, so they are not published. Request a quote through the contact form or by calling a branch.";

const productUrl = (category: ProductCategory, product: Product) =>
  `${SITE_URL}/product/${category}/${product.productLink}`;

const quoteUrl = (category?: ProductCategory, product?: Product) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (product) params.set("product", product.productLink);
  const query = params.toString();
  return `${SITE_URL}/contact${query ? `?${query}` : ""}`;
};

function branchesMarkdown() {
  return BRANCHES.map((branch) => {
    const phones = branch.phones
      .map((p) => `${p.label} ${p.display} (${p.tel})`)
      .join(", ");
    return `### ${branch.name} branch

- Address: ${branch.addressText}
- Phone: ${phones}
- Email: ${branch.emails.join(", ")}
- Map: ${branch.mapLinkUrl}
- Serves: ${branch.areasServed.join(", ")}`;
  }).join("\n\n");
}

function categoriesMarkdown() {
  return Object.entries(productCategoryInfo)
    .map(
      ([slug, info]) =>
        `- [${info.title}](${SITE_URL}/product/${slug}): ${info.description}`,
    )
    .join("\n");
}

/** llms.txt (llmstxt.org): a short map of the site for AI assistants. */
export function llmsTxt() {
  const branches = BRANCHES.map(
    (branch) =>
      `- ${branch.name} branch: ${branch.addressText}. Phone ${branch.phones
        .map((p) => p.display)
        .join(" / ")}. ${branch.nearbyNote}`,
  ).join("\n");

  return `# ${SITE_NAME}

> ${SUMMARY}

Heijun serves Central Luzon (Angeles City, Clark, Pampanga) and Boracay, Aklan and Western Visayas. Hotel amenities can be customized to match a property's colors, fragrance and design. Buyers request a quote through the contact page or by calling a branch.

## Branches

${branches}

## Product categories

${categoriesMarkdown()}

## Buying from Heijun

- [Request a quote](${SITE_URL}/contact): Contact form, phone numbers and emails for both branches
- [About Heijun](${SITE_URL}/about): Company background and the hotels and resorts it supplies
- [Terms of Use](${SITE_URL}/terms): Terms for using this website and sending inquiries

## For agents

- Markdown: request any page with \`Accept: text/markdown\`, or add \`.md\` to its path (${SITE_URL}/index.md for the homepage)
- MCP server (read-only catalogue tools): ${SITE_URL}/mcp
- Pricing: ${PRICING_NOTE}
`;
}

function homeMarkdown() {
  return `# ${SITE_NAME}

${SUMMARY}

HEIJUN is a one-stop shop for hotel product needs: linens and amenities, housekeeping and service equipment, with consistent quality and value. Hotel amenities can be customized to match a property's colors, fragrance and design.

## Product categories

${categoriesMarkdown()}

## Pricing

${PRICING_NOTE}

## Branches

${branchesMarkdown()}

## Links

- [About us](${SITE_URL}/about)
- [Contact us and request a quote](${SITE_URL}/contact)
- [Terms of Use](${SITE_URL}/terms)
- Facebook: ${SOCIAL_LINKS.facebook}
- Instagram: ${SOCIAL_LINKS.instagram}
- LinkedIn: ${SOCIAL_LINKS.linkedin}
`;
}

function aboutMarkdown() {
  return `# About ${SITE_NAME}

HEIJUN HOTEL SUPPLY is your trusted partner, catering to all your hotel supply needs with utmost convenience.

We take pride in offering personalized hotel linens and towels carefully designed by our experts, who have nearly three decades of experience in fabric and textiles. We provide linen products and towels at various price points without compromising quality, and every product goes through our evaluation from factory to delivery.

To emphasize your brand and establishment, we offer customization services for our hotel amenities. We can match the colors, fragrance and design of our products to your unique line.

## Mission

To deliver flexibility and value through our wide range of hotel supplies, spanning across all levels of luxury and quality.

## Vision

To be the leading provider of hotel supplies and be the trusted partners and be the brand of choice in creating the face of their business.

## Contact

${branchesMarkdown()}

[Request a quote](${SITE_URL}/contact)
`;
}

function contactMarkdown() {
  return `# Contact ${SITE_NAME}

Send an inquiry or request a quote with the form at ${SITE_URL}/contact, or call or email the branch nearest you. To ask about a specific product, open ${SITE_URL}/contact?category=<category-slug>&product=<product-slug> and the form is prefilled.

${PRICING_NOTE}

${branchesMarkdown()}
`;
}

function categoryMarkdown(category: ProductCategory) {
  const info = productCategoryInfo[category];
  const products = productsByCategory[category]
    .map(
      (product) =>
        `- [${product.productName}](${productUrl(category, product)})${
          product.productDescription ? `: ${product.productDescription}` : ""
        }`,
    )
    .join("\n");

  return `# ${info.title}

${info.description}

${PRICING_NOTE}

## Products

${products}

[Request a quote for ${info.title.toLowerCase()}](${quoteUrl(category)})
`;
}

function productMarkdown(category: ProductCategory, product: Product) {
  const details = product.productDetails?.length
    ? `\n## Details\n\n${product.productDetails
        .map((d) => `- ${d.label}: ${d.value}`)
        .join("\n")}\n`
    : "";
  const sizes = product.bedSize?.length
    ? `\n## Sizes\n\n${product.bedSize
        .map((s) => `- ${s.name}: ${s.dimensions}`)
        .join("\n")}\n`
    : "";

  return `# ${product.productName}

Category: [${productCategoryInfo[category].title}](${SITE_URL}/product/${category})

${product.productDescription ?? product.metaDescription ?? ""}
${details}${sizes}
## Price and ordering

${PRICING_NOTE}

[Inquire about this product](${quoteUrl(category, product)})
`;
}

/**
 * Markdown for a page path such as "/", "/about" or "/product/housekeeping",
 * or null when the page has no Markdown version.
 */
export function pageMarkdown(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  const key = `/${parts.join("/")}`;

  if (key === "/") return homeMarkdown();
  if (key === "/about") return aboutMarkdown();
  if (key === "/contact") return contactMarkdown();
  if (key === "/terms") return termsMarkdown(branchesMarkdown());

  if (parts[0] === "product" && parts[1] && isProductCategory(parts[1])) {
    const category = parts[1];
    if (parts.length === 2) return categoryMarkdown(category);
    if (parts.length === 3) {
      const product = productsByCategory[category].find(
        (p) => p.productLink === parts[2],
      );
      if (product) return productMarkdown(category, product);
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Read-only catalogue tools, shared by /mcp and the WebMCP tools.     */
/* ------------------------------------------------------------------ */

export type AgentTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  run: (args: Record<string, unknown>) => string;
};

const categorySlugs = Object.keys(productCategoryInfo) as ProductCategory[];

function searchProducts(args: Record<string, unknown>) {
  const query = String(args.query ?? "").trim().toLowerCase();
  const category =
    typeof args.category === "string" && isProductCategory(args.category)
      ? args.category
      : undefined;
  const limit = Math.min(Math.max(Number(args.limit) || 10, 1), 50);
  const words = query.split(/\s+/).filter(Boolean);

  const matches: { score: number; text: string }[] = [];
  for (const slug of category ? [category] : categorySlugs) {
    for (const product of productsByCategory[slug]) {
      const name = product.productName.toLowerCase();
      const haystack = [
        product.productName,
        product.cardName,
        product.productDescription,
        product.metaDescription,
        productCategoryInfo[slug].title,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (words.length && !words.every((w) => haystack.includes(w))) continue;
      const score = words.filter((w) => name.includes(w)).length;
      matches.push({
        score,
        text: `- ${product.productName} (${productCategoryInfo[slug].title})\n  Page: ${productUrl(slug, product)}\n  Quote: ${quoteUrl(slug, product)}${
          product.productDescription ? `\n  ${product.productDescription}` : ""
        }`,
      });
    }
  }

  if (matches.length === 0) {
    return `No products matched "${query}". Try a shorter word, or call list_product_categories to browse.`;
  }
  matches.sort((a, b) => b.score - a.score);
  const shown = matches.slice(0, limit);
  return `${matches.length} product(s) found${
    matches.length > shown.length ? `, showing ${shown.length}` : ""
  }. ${PRICING_NOTE}\n\n${shown.map((m) => m.text).join("\n")}`;
}

export const AGENT_TOOLS: AgentTool[] = [
  {
    name: "search_products",
    title: "Search the product catalogue",
    description:
      "Search Heijun's hotel supply catalogue (amenities, linens and towels, guest room, housekeeping, lobby, restaurant, leather and electronic products). Returns product names, page links and a prefilled quote link. Prices are not published; Heijun quotes on request.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Words to look for, e.g. 'bath towel' or 'shampoo'. Leave empty to list everything in a category.",
        },
        category: {
          type: "string",
          enum: categorySlugs,
          description: "Optional category slug to search within.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 50,
          description: "Most results to return (default 10).",
        },
      },
      additionalProperties: false,
    },
    run: searchProducts,
  },
  {
    name: "list_product_categories",
    title: "List product categories",
    description:
      "List Heijun's product categories with their slugs, descriptions, page links and number of products.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () =>
      categorySlugs
        .map(
          (slug) =>
            `- ${productCategoryInfo[slug].title} (slug: ${slug}, ${productsByCategory[slug].length} products): ${productCategoryInfo[slug].description}\n  ${SITE_URL}/product/${slug}`,
        )
        .join("\n"),
  },
  {
    name: "get_contact_info",
    title: "Get branch contact details",
    description:
      "Get Heijun's branch addresses, phone numbers, emails and service areas, and how to request a quote.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => `${branchesMarkdown()}\n\n${PRICING_NOTE}\nQuote form: ${quoteUrl()}`,
  },
];

export function findAgentTool(name: string) {
  return AGENT_TOOLS.find((tool) => tool.name === name);
}
