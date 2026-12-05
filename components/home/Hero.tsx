import Image from "next/image";
import { ButtonPrimary, ButtonSecondary } from "../ui/button";
import Parallax from "../motion/Parallax";

export default function Hero() {
  return (
    <section className="relative h-dvh w-screen flex flex-col justify-center items-center overflow-hidden">

      <div className="absolute inset-0 z-0">
        {/* The photo stays visible from the first paint (it is the LCP image):
            it only settles from a slight zoom, then drifts on scroll. */}
        <Parallax speed={0.15}>
          <Image
            src="/images/home/heijun-hotel-supplies-philippines.webp"
            alt="Heijun Hotel Supplies and General Merchandise in the Philippines"
            fill
            sizes="100vw"
            className="object-cover hero-zoom"
            loading="eager"
          />
        </Parallax>
      </div>
      <div 
        className="
          relative 
          z-10 
          w-full 
          h-auto 
          flex 
          flex-col 
          items-center 
          justify-center 
          gap-6 
          text-center 
          max-w-200
          px-5
          ">
        <h1 className="text-[#704D00] font-bold hero-in-soft">Your Partner in World-Class Hotel Essentials</h1>
        <p className="hero-in" style={{ "--d": "250ms" } as React.CSSProperties}>
          HEIJUN is a One-Stop-Shop for your hotel product needs.
        </p>
        <div
          className="flex flex-col md:flex-row gap-4 hero-in"
          style={{ "--d": "450ms" } as React.CSSProperties}
        >
          <ButtonPrimary link="#product" label="Explore Our Products" />
          <ButtonSecondary link="/contact" label="Get In Touch" />
        </div>
      </div>
    </section>
  )
}
