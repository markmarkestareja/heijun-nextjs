import Image from "next/image";
import React from "react";
import Reveal from "../motion/Reveal";
import Parallax from "../motion/Parallax";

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
        <h2>What We Offer</h2>
        <p>
          We are your trusted partner in hospitality, providing everything your
          property needs—from linens and amenities to housekeeping and service
          equipment. Our curated selection ensures consistent quality and value
          for every business needs.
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
