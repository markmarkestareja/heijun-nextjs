import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  isProductCategory,
  productCategoryInfo,
  productsByCategory,
} from "@/data/Products";
import { ButtonPrimary } from "@/components/ui/button";
import { pageMetadata } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

type Props = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;

  if (!isProductCategory(category)) {
    return {};
  }

  const product = productsByCategory[category].find(
    (product) => product.productLink === slug,
  );

  if (!product) {
    return {};
  }

  return pageMetadata({
    title: product.metaTitle ?? product.productName,
    description: product.metaDescription ?? product.productDescription ?? "",
    path: `/product/${category}/${product.productLink}`,
    image: `/images/product/${category}/${product.productImage}.webp`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { category, slug } = await params;

  if (!isProductCategory(category)) {
    notFound();
  }

  const product = productsByCategory[category].find(
    (product) => product.productLink === slug,
  );

  if (!product) {
    notFound();
  }

  return (
    <>
      <JsonLd
        // No Product markup: Google only accepts it with a price, rating or
        // reviews, and Heijun sells on quotes. See productSchema in lib/schema.ts.
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            {
              name: productCategoryInfo[category].title,
              path: `/product/${category}`,
            },
            {
              name: product.productName,
              path: `/product/${category}/${product.productLink}`,
            },
          ]),
        ]}
      />
      <section className="border pt-25! bg-yellow1 flex flex-col justify-center items-center lg:items-start">
        <p className="mb-4 text-[14px]! font-bold">
          <Link href={`/product/${category}`}>
            {productCategoryInfo[category].title}
          </Link> /{" "}
          {product.productName}
        </p>
        <div className="relative flex flex-col lg:flex-row justify-center items-center lg:items-start">
          <div className="top-0 flex-1 max-w-150 h-auto bg-yellow2">
            <Image
              src={`/images/product/${category}/${product.productImage}.webp`}
              alt={product.productImageAlt}
              width={1000}
              height={1000}
              className="object-contain h-auto w-full"
            />
          </div>
          <div className="flex-1 pt-4 lg:p-4 lg:ml-8 flex flex-col justify-start items-center lg:items-start gap-6 hero-in-soft">
            <h1 className="m-0!">{product.productName}</h1>
            <p>{product.productDescription}</p>

            {product.productDetails && (
              <div className="flex flex-col gap-3 text-start">
                {product.productDetails.map((detail) => (
                  <p key={detail.label}>
                    <strong>{detail.label}: </strong>
                    {detail.value}
                  </p>
                ))}
              </div>
            )}

            {product.bedSize && (
              <div className="flex flex-col gap-3 text-start">
                <strong>Bed Sizes:</strong>

                <div className="grid grid-cols-2 border">
                  <div className="border-b border-r p-2 font-semibold">
                    Category
                  </div>

                  <div className="border-b p-2 font-semibold">
                    Dimensions
                  </div>

                  {product.bedSize.map((bed) => (
                    <React.Fragment key={bed.name}>
                      <div className="border-b border-r p-2">{bed.name}</div>

                      <div className="border-b p-2">{bed.dimensions}</div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            <ButtonPrimary
              link={`/contact?${new URLSearchParams({ category, product: product.productLink })}`}
              label="Inquire about this product"
            />
          </div>
        </div>
      </section>
    </>
  );
}
