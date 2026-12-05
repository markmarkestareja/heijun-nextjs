import Link from "next/link";
import { BRANCHES } from "@/lib/business";
import { productCategoryInfo } from "@/data/Products";

/**
 * One plain-text summary of who Heijun is, where its branches are and what it
 * supplies, so search engines and AI answers can quote it. Used in the
 * homepage "About Us" section.
 */
export function AboutFactsText({ className = "" }: { className?: string }) {
  const categories = Object.values(productCategoryInfo).map((c) => c.title);

  return (
    <p className={className}>
      Heijun Hotel Supplies &amp; General Merchandise is a Philippine
      wholesaler of hotel supplies, with branches in{" "}
      {BRANCHES.map((branch, i) => (
        <span key={branch.slug}>
          {i > 0 && " and "}
          <Link href={`/locations/${branch.slug}`} className="underline">
            {branch.name}
          </Link>
        </span>
      ))}
      . We supply {categories.join(", ").toLowerCase()} to hotels, resorts,
      inns and restaurants.
    </p>
  );
}
