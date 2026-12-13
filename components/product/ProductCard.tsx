import Image from "next/image";
import Link from "next/link";
import { productsByCategory } from "@/data/Products";
import type { ProductCategory } from "@/types/product";
import Reveal from "@/components/motion/Reveal";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  productCategory: ProductCategory;
};

// The image box is 72% of a card. Cards fill 2 / 3 / 4 / 5 grid columns
// (see app/product/[category]/page.tsx), so this is roughly the image's width.
const IMAGE_SIZES =
  "(min-width: 1280px) 11vw, (min-width: 1024px) 13vw, (min-width: 768px) 15vw, 30vw";

export default function ProductCard({ productCategory }: ProductCardProps) {
  // Listed A to Z by the name shown on the card, so new products land in order.
  const productList = [...productsByCategory[productCategory]].sort((a, b) =>
    (a.cardName ?? a.productName).localeCompare(b.cardName ?? b.productName, "en", {
      sensitivity: "base",
      numeric: true,
    }),
  );

  return (
    <>
      {productList.map((product, index) => {
        const name = product.cardName ?? product.productName;
        const idBase = `product-${productCategory}-${product.productLink}`;
        const nameId = `${idBase}-name`;
        const badgeId = product.badge ? `${idBase}-badge` : undefined;
        const specId = product.spec ? `${idBase}-spec` : undefined;
        const describedBy = [badgeId, specId].filter(Boolean).join(" ") || undefined;

        const card = (
          <Link
            href={`/product/${productCategory}/${product.productLink}`}
            className={styles.card}
            aria-labelledby={nameId}
            aria-describedby={describedBy}
          >
            <div className={styles.well}>
              {product.badge && (
                <span id={badgeId} className={styles.badge}>
                  {product.badge}
                </span>
              )}
              <div className={styles.imageBox}>
                <Image
                  src={`/images/product/${productCategory}/${product.productImage}.webp`}
                  alt={product.productImageAlt}
                  fill
                  sizes={IMAGE_SIZES}
                  loading={index < 5 ? "eager" : "lazy"}
                  className={styles.image}
                />
              </div>
            </div>
            {/* The global h2 rules are overridden in ProductCard.module.css */}
            <h2 id={nameId} className={styles.name}>
              {name}
            </h2>
            {product.spec && (
              <p id={specId} className={styles.spec}>
                {product.spec}
              </p>
            )}
          </Link>
        );

        // The first rows are on screen at load (and hold the LCP image), so they
        // show straight away; later cards fade up as they scroll into view.
        return index < 10 ? (
          <div key={product.productLink} className="h-full">
            {card}
          </div>
        ) : (
          <Reveal key={product.productLink} delay={(index % 5) * 80} className="h-full">
            {card}
          </Reveal>
        );
      })}
    </>
  );
}
