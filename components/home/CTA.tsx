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
            border border-l-0 border-white/40
            bg-white/10
            backdrop-blur-[6px]
            w-full
            max-w-[650px]
            h-fit
            px-8
            py-12
            lg:pl-[107px]
            lg:pr-20
            rounded-e-2xl
            text-left
            flex
            flex-col
            items-start
            text-white
            [text-shadow:1px_2px_6px_rgba(0,0,0,0.35)]
        "
      >
        <p className="font-sans text-[15px]! font-semibold text-white!">Contact Us</p>
        <h2 className="mt-8 text-left! text-white! font-semibold leading-[1.15]! text-[40px] md:text-[52px]!">
          We Would Be Happy
          <br />
          To Hear From You
        </h2>
        <ButtonPrimary
          link="/contact"
          label="Get In Touch With Us"
          addClass="mt-10 w-fit font-sans [text-shadow:none] text-white! rounded-[4px]! px-6.5! py-3! min-[744px]:text-[19px]!"
        />
      </Reveal>
    </section>
  );
}
