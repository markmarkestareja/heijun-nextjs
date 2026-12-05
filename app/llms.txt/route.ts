import { productCategoryInfo } from "@/data/Products";
import { BRANCHES } from "@/lib/business";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// A plain-text summary for AI assistants (llmstxt.org), built at build time.
export const dynamic = "force-static";

export function GET() {
  const categories = Object.entries(productCategoryInfo)
    .map(
      ([slug, info]) =>
        `- [${info.title}](${SITE_URL}/product/${slug}): ${info.description}`,
    )
    .join("\n");

  const branches = BRANCHES.map(
    (branch) =>
      `- [${branch.name} branch](${SITE_URL}/locations/${branch.slug}): ${branch.addressText}. Phone ${branch.phones
        .map((p) => p.display)
        .join(" / ")}. ${branch.nearbyNote}`,
  ).join("\n");

  const body = `# ${SITE_NAME}

> Heijun Hotel Supplies & General Merchandise is a wholesale supplier of hotel supplies in the Philippines. It sells hotel amenities, linens and towels, guest room supplies, housekeeping equipment, lobby products, restaurant supplies and leather accessories to hotels, resorts, inns and restaurants, from branches in Angeles City (Pampanga) and Boracay (Aklan).

Heijun serves Central Luzon (Angeles City, Clark, Pampanga) and Boracay, Aklan and Western Visayas. Hotel amenities can be customized to match a property's colors, fragrance and design. Buyers request a quote through the contact page or by calling a branch.

## Branches

${branches}

## Product categories

${categories}

## Buying from Heijun

- [Request a quote](${SITE_URL}/contact): Contact form, phone numbers and emails for both branches
- [FAQ](${SITE_URL}/faq): Delivery areas, minimum orders, custom logos and scents, lead times and payment terms
- [About Heijun](${SITE_URL}/about): Company background and the hotels and resorts it supplies
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
