import Marquee from "react-fast-marquee";
import { Brands } from "../data/Brands";
import Image from "next/image";

export default function BrandLogos() {
  return (
    <section 
      className="
        flex 
        flex-col 
        items-center
        gap-9
        bg-[linear-gradient(to_top_left,#af821d,#dbc774,#eff0b9)]
        ">
      <h2>Brands Who Trust Us</h2>

      <Marquee
        className="max-w-250"
        >
        {Brands.map((brand) => (
          <div
            key={brand.name}
            className="w-40 h-24 md:w-56 md:h-32 mx-4 md:mx-6 flex items-center justify-center shrink-0"
          >
            <Image
              src={`/images/brands/${brand.logo}`}
              alt={`${brand.name} logo`}
              width={200}
              height={200}
              className="h-16 md:h-24 w-auto max-w-full object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </Marquee>

      {/* The same names as text, since search engines and AI answers can't read logos. */}
      <p className="max-w-250 text-center">
        Hotels and resorts we supply include{" "}
        {Brands.map((brand) => brand.name).join(", ")}.
      </p>
    </section>
  );
}