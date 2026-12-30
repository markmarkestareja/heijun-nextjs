import Reveal from "@/components/motion/Reveal";
import ProductCategoryGrid from "@/components/ProductCategoryGrid";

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
        <h2>Shop Hotel Supplies by Category</h2>
        <p>
          Discover a complete range of premium hotel supplies designed to
          elevate every guest experience. From luxurious pillows and linens to
          essential amenities, housekeeping tools, and elegant lobby accents,
          our carefully curated selection ensures comfort, style, and lasting
          quality for your property.
        </p>
      </Reveal>

      <ProductCategoryGrid />
    </section>
  );
}
