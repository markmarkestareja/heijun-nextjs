import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { productsByCategory } from "@/data/Products";
import type { ProductCategory } from "@/types/product";

type ProductCardProps = {
    productCategory: ProductCategory;
}

export default function ProductCard({
    productCategory,
}: ProductCardProps) {

    const productList = productsByCategory[productCategory];
  return (
    <>
      {productList.map((product, index) => (
        <Card className="overflow-hidden rounded-md p-0 gap-0 bg-white border! border-yellow2! ring-0! shadow-none!" key={index}>
          {/* Two tones: photo on warm stone, name and link on white */}
          <div className="w-full p-4 bg-stone">
            <Image
              src={`/images/product/${productCategory}/${product.productImage}.webp`}
              alt={product.productImageAlt}
              width={500}
              height={500}
              loading={index < 5 ? "eager" : "lazy"}
            />
          </div>
          <CardHeader className="flex flex-col justify-between h-full p-4 bg-white">
            <div className="flex flex-col gap-2">
              <CardTitle>
                {/* ! overrides the global h2 styles in globals.css */}
                <h2 className="m-0! text-left! text-base! md:text-lg! font-medium! leading-normal!">
                  {product.cardName ?? product.productName}
                </h2>
              </CardTitle>
              {/* <CardDescription className="hidden lg:block">{product.productDescription}</CardDescription> */}
            </div>
            <Link href={`/product/${productCategory}/${product.productLink}`} className="mt-4 inline-flex items-center gap-1 self-start text-sm md:text-base font-medium text-bronze underline-offset-4 hover:underline focus-visible:underline">
              View product
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M13.483 4.47a.75.75 0 0 1 1.06 0l6.988 7a.75.75 0 0 1 0 1.06l-6.988 7a.75.75 0 0 1-1.061-1.06l5.709-5.719L3 12.762a.75.75 0 0 1-.002-1.5l16.194-.01l-5.711-5.722a.75.75 0 0 1 0-1.06"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </CardHeader>
        </Card>
      ))}
    </>
  );
}
