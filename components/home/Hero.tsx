import Image from "next/image";
import { ButtonPrimary, ButtonSecondary } from "../ui/button";
import Parallax from "../motion/Parallax";

export default function Hero() {
  return (
    <section className="relative h-dvh w-screen flex flex-col justify-center items-center overflow-hidden md:pb-44!">

      <div className="absolute inset-0 z-0">
        {/* The photo stays visible from the first paint (it is the LCP image):
            it only settles from a slight zoom, then drifts on scroll. */}
        <Parallax speed={0.15}>
          <Image
            src="/images/home/heijun-hotel-supplies-philippines.webp"
            alt="Heijun Hotel Supply & General Merchandise in the Philippines"
            fill
            sizes="100vw"
            className="object-cover hero-zoom"
            loading="eager"
          />
        </Parallax>
        {/* Soft light layer so the text stays readable over the photo. */}
        <div className="absolute inset-0 bg-light/10 bg-[radial-gradient(ellipse_at_50%_42%,rgb(255_252_244/0.85)_0%,rgb(255_252_244/0.65)_40%,transparent_75%)]" />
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
          min-[1300px]:max-w-280
          px-5
          ">
        <p className="hero-in font-bold text-dark!">Your Partner in World-Class Hotel Essentials</p>
        <h1 className="text-[#4A3300] font-bold text-balance hero-in-soft">
          Hotel Supplies for Hotels, Restaurants, and Resorts in the Philippines
        </h1>
        <p className="hero-in font-bold text-dark!" style={{ "--d": "250ms" } as React.CSSProperties}>
          Wholesale linens, amenities and tableware from Angeles City and Boracay.
        </p>
        <div
          className="flex flex-col md:flex-row gap-4 hero-in"
          style={{ "--d": "450ms" } as React.CSSProperties}
        >
          <ButtonPrimary link="#product" label="Explore Our Products" />
          <ButtonSecondary link="/contact" label="Request a Quote" />
        </div>
      </div>
    </section>
  )
}
