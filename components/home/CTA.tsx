import Image from "next/image";
import React from "react";
import { ButtonPrimary } from "../ui/button";
import Reveal from "../motion/Reveal";
import Parallax from "../motion/Parallax";

export default function CTA() {
  return (
    <section className="p-0! h-screen w-full flex items-center overflow-hidden">
      <Parallax speed={0.12}>
        <Image
          src="/images/home/main-cta-img.webp"
          alt="image"
          fill
          sizes="100vw"
          className="object-cover scale-x-[-1]"
        />
      </Parallax>
      <Reveal
        variant="left"
        className="
            relative 
            z-10 
            border border-white/20
            bg-white/10
            backdrop-blur-md 
            w-fit 
            max-w-175 
            h-fit 
            p-8 
            lg:pl-30
            rounded-e-xl
            text-center
            flex
            flex-col
            items-center
            gap-2
        "
      >
        <p>Contact Us</p>
        <h2>We Would be Happy to Hear from You</h2>
        <ButtonPrimary link="/contact" label="Get in Touch with Us" addClass="mt-9 w-fit" />
      </Reveal>
    </section>
  );
}
