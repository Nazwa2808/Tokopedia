"use client";

import { useState } from "react";
import Image from "next/image";

export default function Banner() {
  const banners = [
    "/banner.jpg",
    "/banner2.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextBanner = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="w-full relative">
      {/* Banner full-width, responsive */}
      <div className="w-full relative h-[400px]">
        <Image
          src={banners[current]}
          alt="Banner Promo"
          fill
          className="object-contain w-full h-full"/>
        <button
          onClick={prevBanner}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-700 font-bold text-6xl">
          ‹
        </button>
        <button
          onClick={nextBanner}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-700 font-bold text-6xl">
          ›
        </button>
      </div>
    </div>
  );
}
