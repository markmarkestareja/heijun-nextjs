import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { isProductCategory, productCategoryInfo } from "@/data/Products";
import { pageMetadata, SITE_SHORT_NAME } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;

  if (!isProductCategory(category)) {
    return {};
  }

  const { title, description } = productCategoryInfo[category];

  return pageMetadata({
    title: `${title} | ${SITE_SHORT_NAME}`,
    description,
    path: `/product/${category}`,
  });
}

export default async function ProductCategoryPage({ params }: Props) {
  const { category } = await params;

  if (!isProductCategory(category)) {
    notFound();
  }

  const categoryData = productCategoryInfo[category];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: categoryData.title, path: `/product/${category}` },
        ])}
      />
      <section className="pt-25! lg:pt-30! border flex flex-col gap-9 bg-ivory text-dark">
        <h1 className="hero-in-soft">{categoryData.title}</h1>
        <p className="hero-in" style={{ "--d": "150ms" } as React.CSSProperties}>{categoryData.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-7">
          <ProductCard productCategory={category} />
        </div>
      </section>
    </>
  );
}
