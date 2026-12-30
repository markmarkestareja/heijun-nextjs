import Image from "next/image";
import Link from "next/link";
import React from "react";
import Reveal from "../motion/Reveal";
import Parallax from "../motion/Parallax";

const LINK_CLASS = "text-bronze underline underline-offset-4";

export default function Offer() {
  return (
    <section
        className="
            flex
            flex-col
            gap-9
        "
    >
      <Reveal
        className="
            flex 
            flex-col 
            gap-2
            text-center
            "
      >
        <h2 className="text-balance">Wholesale Hotel and Restaurant Supplies in One Place</h2>
        <p>
          Heijun supplies hotels, resorts, inns and restaurants with{" "}
          <Link href="/product/linens-and-towels" className={LINK_CLASS}>
            bed linens and towels
          </Link>
          ,{" "}
          <Link href="/product/hotel-amenities" className={LINK_CLASS}>
            guest amenities
          </Link>
          ,{" "}
          <Link href="/product/housekeeping" className={LINK_CLASS}>
            housekeeping equipment
          </Link>
          ,{" "}
          <Link href="/product/lobby-products" className={LINK_CLASS}>
            lobby products
          </Link>{" "}
          and{" "}
          <Link href="/product/restaurant-supplies" className={LINK_CLASS}>
            restaurant supplies
          </Link>
          . Hotel amenities can be customized to match your property&apos;s
          colors, fragrance and design.
        </p>
      </Reveal>
      <Reveal
        variant="wipe"
        className="
            w-full
            h-[30vh] md:h-[50vh] lg:h-[70vh]
            overflow-hidden
            relative
            rounded-xl
            ">
        <Parallax>
          <Image
            src="/images/home/pump-bottle-dispenser.webp"
            alt="Hotel bathroom pump bottle dispenser"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
      </Reveal>
    </section>
  );
}
