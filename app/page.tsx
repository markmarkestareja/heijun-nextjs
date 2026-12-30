import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BrandLogos from "@/components/BrandLogos";
import Offer from "@/components/home/Offer";
import ProductCategories from "@/components/home/ProductCategories";
import About from "@/components/home/About";
import Gallery from "@/components/home/Gallery";
import Branches from "@/components/home/Branches";
import CTA from "@/components/home/CTA";
import JsonLd from "@/components/JsonLd";
import { BRANCHES } from "@/lib/business";
import {
  localBusinessSchema,
  productCategoriesSchema,
  websiteSchema,
} from "@/lib/schema";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          websiteSchema(),
          ...BRANCHES.map(localBusinessSchema),
          productCategoriesSchema(),
        ]}
      />
      <Hero />
      <BrandLogos />
      <Offer />
      <ProductCategories />
      <About />
      <Gallery />
      <Branches />
      <CTA />
    </>
  );
}
