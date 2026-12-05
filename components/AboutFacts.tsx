import Link from "next/link";
import { BRANCHES } from "@/lib/business";
import { productCategoryInfo } from "@/data/Products";
import Reveal from "./motion/Reveal";

/**
 * One plain-text summary of who Heijun is, where its branches are and what it
 * supplies, so search engines and AI answers can quote it. Used in the
 * homepage "About Us" section and on the About page.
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

/** "About Heijun at a Glance" block for the About page. */
export default function AboutFacts() {
  return (
    <section className="flex flex-col gap-6 bg-ivory text-dark">
      <Reveal as="div">
        <h2>About Heijun at a Glance</h2>
      </Reveal>
      <Reveal delay={120}>
        <AboutFactsText className="text-center max-w-250 mx-auto" />
      </Reveal>
    </section>
  );
}
