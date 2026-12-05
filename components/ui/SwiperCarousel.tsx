"use client";

import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { GalleryImages } from "@/data/GalleryImages";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SwiperCarousel() {
  return (
    <div className="mx-auto w-full max-w-[750px]">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        // Moves on every 4 seconds and pauses while the pointer is over it.
        // Using the arrows or dots doesn't stop it.
        autoplay={{
          delay: 4000,
          pauseOnMouseEnter: true,
          disableOnInteraction: false,
        }}
        speed={900}
        onSwiper={(swiper) => {
          // No automatic sliding for people who asked their device to reduce motion.
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            swiper.autoplay.stop();
          }
        }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="aspect-3/2 w-full"
      >
        {GalleryImages.map((GalleryImage, index) => (
          <SwiperSlide
            key={index}
            className="relative flex items-center justify-center rounded-xl overflow-hidden"
          >
            <Image
              src={`/images/gallery/${GalleryImage.img}`}
              alt={GalleryImage.alt}
              fill
              className="object-cover"
              sizes="(max-width: 750px) 100vw, 750px"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}