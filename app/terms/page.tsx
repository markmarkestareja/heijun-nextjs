import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BRANCHES } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, SITE_SHORT_NAME } from "@/lib/site";
import { TERMS_INTRO, TERMS_LAST_UPDATED, TERMS_SECTIONS } from "@/lib/terms";

export const metadata: Metadata = pageMetadata({
  title: `Terms of Use | ${SITE_SHORT_NAME}`,
  description:
    "Terms for using the Heijun Hotel Supply website: product information, quotations, inquiries and your information.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ])}
      />
      <section className="pt-25! lg:pt-30! flex flex-col gap-6 bg-(image:--gradient)">
        <h1 className="hero-in-soft">Terms of Use</h1>
        <p className="max-w-250 hero-in" style={{ "--d": "150ms" } as React.CSSProperties}>
          Last updated: {TERMS_LAST_UPDATED}
        </p>
        <p className="max-w-250 hero-in" style={{ "--d": "300ms" } as React.CSSProperties}>
          {TERMS_INTRO}
        </p>
      </section>

      <section className="flex flex-col gap-8 bg-ivory text-dark">

        {TERMS_SECTIONS.map((section) => (
          <div key={section.heading} className="flex flex-col gap-2 max-w-250">
            <h2 className="text-left! text-2xl! md:text-3xl! leading-tight!">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}

        <div className="flex flex-col gap-2 max-w-250">
          <h2 className="text-left! text-2xl! md:text-3xl! leading-tight!">
            Contact us
          </h2>
          <p>
            Questions about these terms? Use our{" "}
            <Link href="/contact" className="underline">
              contact form
            </Link>{" "}
            or reach a branch directly:
          </p>
          <ul className="flex flex-col gap-2">
            {BRANCHES.map((branch) => (
              <li key={branch.slug}>
                <span className="font-semibold">{branch.name}:</span>{" "}
                {branch.addressText}. Phone{" "}
                {branch.phones.map((p) => p.display).join(" / ")}. Email{" "}
                {branch.emails[0]}.
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
