import Link from "next/link";
import { BRANCHES, COMPANY_FACTS, CONFIRM } from "@/lib/business";
import { productCategoryInfo } from "@/data/Products";

/** Short "About Heijun" facts as plain text, so search engines and AI answers can quote them. */
export default function AboutFacts() {
  const categories = Object.values(productCategoryInfo).map((c) => c.title);
  const facts = [
    {
      label: "In business since",
      value: COMPANY_FACTS.foundingYear?.toString() ?? CONFIRM,
    },
    {
      label: "Hotels and resorts served",
      value: COMPANY_FACTS.hotelsServed ?? CONFIRM,
    },
    {
      label: "Branches",
      value: `${COMPANY_FACTS.branchCount} (${BRANCHES.map((b) => b.name).join(" and ")})`,
    },
    {
      label: "Product categories",
      value: `${categories.length}`,
    },
  ];

  return (
    <section className="flex flex-col gap-6 bg-ivory text-dark">
      <h2>About Heijun at a Glance</h2>
      <p className="text-center max-w-250 mx-auto">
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
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-250 mx-auto w-full">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col gap-1 rounded-md border border-yellow2 bg-white p-4 text-center"
          >
            <dt className="text-sm text-dark-muted">{fact.label}</dt>
            <dd className="text-lg md:text-xl font-semibold">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
