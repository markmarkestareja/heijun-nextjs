import Marquee from "react-fast-marquee";
import { Brands } from "../data/Brands";
import Image from "next/image";
import Reveal from "./motion/Reveal";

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
      <Reveal as="div">
        <h2>Brands Who Trust Us</h2>
      </Reveal>

      <Reveal variant="fade" delay={150} className="w-full max-w-250">
      {/* Soft fade at the left and right edges. A mask works over the gold
          gradient, where the marquee's own solid-colour fade would not. */}
      <Marquee
        className="max-w-250"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
        >
        {Brands.map((brand) => (
          <div
            key={brand.name}
            className="h-24 md:h-32 mx-3 md:mx-5 flex items-center justify-center shrink-0"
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
      </Reveal>

      {/* The same names as text, since search engines and AI answers can't read logos. */}
      <Reveal as="p" delay={250} className="max-w-250 text-center">
        Hotels and resorts we supply include{" "}
        {Brands.map((brand) => brand.name).join(", ")}.
      </Reveal>
    </section>
  );
}