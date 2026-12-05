import Image from "next/image";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ProductCategoriesData } from "@/data/ProductCategories";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";

export default function ProductCategories() {
  return (
    <section
      id="product"
      className="
        flex
        flex-col
        gap-9"
    >
      <Reveal className="flex flex-col gap-2 text-center">
        <h2>Our Products</h2>
        <p>
          Discover a complete range of premium hotel supplies designed to
          elevate every guest experience. From luxurious pillows and linens to
          essential amenities, housekeeping tools, and elegant lobby accents,
          our carefully curated selection ensures comfort, style, and lasting
          quality for your property.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ProductCategoriesData.map((productCategory, index) => (
          <Reveal key={productCategory.href} delay={(index % 3) * 120}>
          <Link
            href={encodeURI(productCategory.href)}
            className="block h-full"
            {...(productCategory.href.endsWith(".pdf") && {
              target: "_blank",
              rel: "noopener",
            })}
          >
            <Card className="relative mx-auto w-full h-full pt-0 transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-xl">
              <div className="h-auto w-full relative aspect-video overflow-hidden">
                <Image
                  src={`/images/home/categories-image/${productCategory.image}`}
                  alt={productCategory.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover/card:scale-105 dark:brightness-40"
                />
              </div>
              <CardHeader>
                <CardTitle
                  className="text-xl md:text-2xl font-bold"
                >
                  <h3>{productCategory.title}</h3>
                </CardTitle>
                <CardDescription
                  className="text-sm md:text-base lg:text-lg text-dark-muted"
                >{productCategory.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
