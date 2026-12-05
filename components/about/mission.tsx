import Image from "next/image";
import Reveal from "../motion/Reveal";
import React from "react";

export default function mission() {
  return (
    <section className="flex flex-col lg:flex-row-reverse gap-9 items-center">
      <Reveal variant="wipe" className="relative w-full h-75 lg:h-100 flex-1 overflow-hidden">
        <Image
          src="/images/gallery/bathroom-pump-dispencer-set.webp"
          alt="Bathroom Pump Dispenser Set"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="lazy"
        />
      </Reveal>
      <Reveal delay={150} className="flex flex-col gap-4 text-center flex-1">
        <h2>Mission</h2>
        <p>
          To deliver flexibility and value through our wide range of hotel
          supplies, spanning across all levels of luxury and quality.
        </p>
      </Reveal>
    </section>
  );
}
