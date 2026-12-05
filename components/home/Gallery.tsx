import React from 'react'
import SwiperCarousel from "@/components/ui/SwiperCarousel";
import Reveal from "@/components/motion/Reveal";

export default function Gallery() {
  return (
    <section className='flex flex-col gap-9'>
      <Reveal
        className="text-center flex flex-col gap-2"
      >
        <p>Gallery</p>
        <h2>Quality meets Affordability</h2>
      </Reveal>

      <Reveal variant="fade" delay={150}>
        <SwiperCarousel />
      </Reveal>
    </section>
  )
}
