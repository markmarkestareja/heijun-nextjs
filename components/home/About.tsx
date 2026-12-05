import Image from "next/image";
import React from "react";
import { ButtonPrimary } from "../ui/button";
import Reveal from "../motion/Reveal";
import { AboutFactsText } from "../AboutFacts";

export default function About() {
  return (
    <section
      className="
        relative
        flex
        flex-col
        lg:flex-row
        items-center
        gap-9
        lg:pr-0!
        lg:h-lvh
        bg-(image:--gradient)
      "
    >
      <Reveal className="relative lg:flex-1 text-center flex flex-col gap-2 items-center">
        <h2>About Us</h2>
        <p>
          HEIJUN is a wholesaling company that provides high quality and
          affordable products in the hospitality industry. We supply superior
          quality hotel lines, towels, pillows, and other amenities. The company
          also offers items, ranging from safety deposit boxes, leather
          products, restaurant equipment for guests, housekeeping supplies and
          lobby products.
        </p>
        <AboutFactsText className="mt-4" />
        <ButtonPrimary
          link="/about"
          label="Learn More About Our Company"
          addClass="Block w-max mt-9"
        />
      </Reveal>

      <Reveal
        variant="wipe"
        className="relative h-[50vh] lg:h-full w-full lg:flex-1 rounded-xl lg:rounded-l-xl lg:rounded-r-none overflow-hidden pt-10 pb-10"
      >
        <Image
          src="/images/home/heijun-team.webp"
          alt="Heijun Team at the office"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="lazy"
        />
      </Reveal>
    </section>
  );
}
