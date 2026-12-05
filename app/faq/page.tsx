import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/motion/Reveal";
import { ButtonPrimary } from "@/components/ui/button";
import { FAQS } from "@/data/Faq";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Hotel Supplies FAQ | Heijun Hotel Supplies & General Merchandise",
  description:
    "Answers for hotel and resort buyers: delivery areas, minimum orders, custom logos and scents, lead times, payment terms, and how to request a quote from Heijun.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <section className="pt-25! lg:pt-30! flex flex-col gap-6 bg-(image:--gradient)">
        <h1 className="hero-in-soft">Frequently Asked Questions</h1>
        <p className="max-w-250 hero-in" style={{ "--d": "150ms" } as React.CSSProperties}>
          Answers to the questions hotel, resort and restaurant buyers ask us
          most. Don&apos;t see yours? <Link href="/contact" className="underline">Contact us</Link>{" "}
          and our team will help.
        </p>
      </section>

      <section className="flex flex-col gap-8 bg-ivory text-dark">
        {FAQS.map((faq) => (
          <Reveal key={faq.question} className="flex flex-col gap-2 max-w-250">
            <h2 className="text-left! text-2xl! md:text-3xl! leading-tight!">
              {faq.question}
            </h2>
            <p>{faq.answer}</p>
          </Reveal>
        ))}
      </section>

      <Reveal as="section" className="flex flex-col gap-4 items-start">
        <h2 className="text-left!">Ready to Order?</h2>
        <p className="max-w-250">
          Send us your list of products and quantities, or visit our{" "}
          <Link href="/locations/angeles-city" className="underline">Angeles City</Link>{" "}
          or <Link href="/locations/boracay" className="underline">Boracay</Link>{" "}
          branch.
        </p>
        <ButtonPrimary link="/contact" label="Request a quote" />
      </Reveal>
    </>
  );
}
