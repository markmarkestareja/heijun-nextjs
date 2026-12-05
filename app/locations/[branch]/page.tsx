import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/motion/Reveal";
import { ButtonPrimary } from "@/components/ui/button";
import { productCategoryInfo } from "@/data/Products";
import { BRANCHES, CONFIRM, getBranch } from "@/lib/business";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

type Props = {
  params: Promise<{ branch: string }>;
};

// Only the branches in lib/business.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCHES.map((branch) => ({ branch: branch.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const branch = getBranch((await params).branch);
  if (!branch) return {};

  return pageMetadata({
    title: branch.metaTitle,
    description: branch.metaDescription,
    path: `/locations/${branch.slug}`,
  });
}

export default async function LocationPage({ params }: Props) {
  const branch = getBranch((await params).branch);
  if (!branch) notFound();

  const otherBranches = BRANCHES.filter((b) => b.slug !== branch.slug);

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(branch),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: `${branch.name} Branch`, path: `/locations/${branch.slug}` },
          ]),
        ]}
      />

      <section className="pt-25! lg:pt-30! flex flex-col gap-6 bg-(image:--gradient)">
        <p className="text-sm! md:text-base!">
          <Link href="/">Home</Link> / {branch.name} Branch
        </p>
        <h1 className="hero-in-soft">Hotel Supplies in {branch.name}</h1>
        {branch.intro.map((paragraph, i) => (
          <p
            key={paragraph.slice(0, 32)}
            className="max-w-250 hero-in"
            style={{ "--d": `${150 + i * 120}ms` } as React.CSSProperties}
          >
            {paragraph}
          </p>
        ))}
        <div
          className="hero-in"
          style={{ "--d": `${150 + branch.intro.length * 120}ms` } as React.CSSProperties}
        >
          <ButtonPrimary
            link="/contact"
            label={`Request a quote from our ${branch.name} branch`}
            addClass="w-fit"
          />
        </div>
      </section>

      <section className="flex flex-col lg:flex-row gap-9 bg-ivory text-dark">
        <Reveal className="flex flex-col gap-4 flex-1">
          <h2 className="text-left!">Visit or Contact Us</h2>
          <address className="not-italic">
            <ul className="flex flex-col gap-2">
              <li>
                <span>Address: </span>
                {branch.addressText}
              </li>
              {branch.phones.map((phone) => (
                <li key={phone.tel}>
                  <span>{phone.label}: </span>
                  <a href={`tel:${phone.tel}`}>{phone.display}</a>
                </li>
              ))}
              <li>
                <span>Email: </span>
                {branch.emails.map((email, i) => (
                  <span key={email} className="font-normal!">
                    {i > 0 && " | "}
                    <a href={`mailto:${email}`} className="break-all">
                      {email}
                    </a>
                  </span>
                ))}
              </li>
              <li>
                <span>Opening hours: </span>
                {branch.openingHours?.join(", ") ?? CONFIRM}
              </li>
            </ul>
          </address>
          <a
            href={branch.mapLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline w-fit"
          >
            Get directions on Google Maps
          </a>
        </Reveal>
        <Reveal variant="fade" delay={150} className="flex-1 min-h-80">
          <iframe
            title={`Map of Heijun's ${branch.name} branch`}
            src={branch.mapEmbedUrl}
            className="border-0 w-full h-full min-h-80 rounded-lg"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </Reveal>
      </section>

      <section className="flex flex-col lg:flex-row gap-9">
        <Reveal className="flex flex-col gap-4 flex-1">
          <h2 className="text-left!">Areas We Serve</h2>
          <p>{branch.nearbyNote}</p>
          <ul className="list-disc pl-6 flex flex-col gap-1">
            {branch.areasServed.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <p className="text-sm!">Delivery coverage and fees: {CONFIRM}</p>
        </Reveal>
        <Reveal delay={150} className="flex flex-col gap-4 flex-1">
          <h2 className="text-left!">Who We Supply</h2>
          <ul className="list-disc pl-6 flex flex-col gap-1">
            {branch.whoWeServe.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reveal as="section" className="flex flex-col gap-4 bg-ivory text-dark">
        <h2 className="text-left!">Products Available from {branch.name}</h2>
        <p>
          Browse our catalog below, then send us your list. Stock carried at
          this branch: {CONFIRM}
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(productCategoryInfo).map(([slug, info]) => (
            <li key={slug}>
              <Link href={`/product/${slug}`} className="underline font-semibold">
                {info.title}
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="flex flex-col gap-4 items-start">
        <h2 className="text-left!">Get a Quote</h2>
        <p className="max-w-250">
          Tell us your property, the products and quantities you need, and when
          you need them. Our {branch.name} team will reply with a quote. Have
          a question first? Read our{" "}
          <Link href="/faq" className="underline">
            frequently asked questions
          </Link>
          .
        </p>
        <ButtonPrimary link="/contact" label="Request a quote" />
        {otherBranches.map((other) => (
          <p key={other.slug} className="text-sm! md:text-base!">
            Also see our{" "}
            <Link href={`/locations/${other.slug}`} className="underline">
              {other.name} branch
            </Link>
            .
          </p>
        ))}
      </Reveal>
    </>
  );
}
