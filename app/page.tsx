import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BrandLogos from "@/components/BrandLogos";
import Offer from "@/components/home/Offer";
import ProductCategories from "@/components/home/ProductCategories";
import About from "@/components/home/About";
import AboutFacts from "@/components/AboutFacts";
import Gallery from "@/components/home/Gallery";
import CTA from "@/components/home/CTA";
import JsonLd from "@/components/JsonLd";
import { BRANCHES } from "@/lib/business";
import { localBusinessSchema } from "@/lib/schema";
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={BRANCHES.map(localBusinessSchema)} />
      <Hero />
      <BrandLogos />
      <Offer />
      <ProductCategories />
      <About />
      <AboutFacts />
      <Gallery />
      <CTA />
    </>
  );
}
