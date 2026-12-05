import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="text-center flex flex-col gap-5 justify-center items-center bg-(image:--gradient)">
      <div className="max-w-250 flex flex-col gap-4 pt-20">
        <h1 className="hero-in-soft">Who We Are</h1>
        <div className="relative h-[50vh] w-full overflow-hidden rounded-lg">
          <Image
            src="/images/home/heijun-team.webp"
            alt="Heijun Team at the office"
            fill
            sizes="(min-width: 1000px) 1000px, 100vw"
            className="object-cover hero-zoom"
            loading="eager"
          />
        </div>
        <p className="hero-in" style={{ "--d": "200ms" } as React.CSSProperties}>
          HEIJUN HOTEL SUPPLIES is your trusted partner, catering to all your
          hotel supply needs with utmost convenience.
        </p>

        <p className="hero-in" style={{ "--d": "320ms" } as React.CSSProperties}>
          We take pride in offering personalized hotel lines and towels
          carefully designed by our experts who have nearly three decades worth
          of experience in the field of fabric and textiles. We are committed to
          providing linen products and towels at various price points without
          compromising its quality. We guarantee each product has gone through
          our rigorous evaluation from our factory to delivery, ensuring each
          product meets our standards.
        </p>

        <p className="hero-in" style={{ "--d": "440ms" } as React.CSSProperties}>
          To emphasize your brand and establishment, we offer customization
          services for our hotel amenities. We are able to match the colors,
          fragrance, and design of our products to your unique line. We make
          sure your hotel leaves a lasting impression of luxury and quality to
          your quest through our high-quality products.
        </p>
      </div>
    </section>
  );
}
