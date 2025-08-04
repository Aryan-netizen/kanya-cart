"use client";
import React from "react";
import { CardCarousel } from "../../../components/ui/card-carousel";
import WrapButton from "../../../components/ui/wrap-button";

const Hero = () => {
  const images = [
    { src: "/card1/image1.svg", alt: "Image 1" },
    { src: "/card1/image2.svg", alt: "Image 2" },
    { src: "/card1/image3.svg", alt: "Image 3" },
    { src: "/card1/image4.svg", alt: "Image 4" },
    { src: "/card1/image5.svg", alt: "Image 5" },
    { src: "/card1/image6.svg", alt: "Image 6" },
  ];
  return (
    <div className="pt-24">
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col gap-2 mx-auto">
                <h3 className="text-[64px] text-center opacity-85 font-bold tracking-tight">
                  PREMIUM SALWAR SUITS
                </h3>
                <p className="text-center w-[70%] text-gray-500 mx-auto text-2xl">Leading manufacturer of premium Salwar Suits, blending tradition with modern elegance.</p>
            </div>
          </div>
      <CardCarousel
        images={images}
        autoplayDelay={8000}
        showPagination={false}
        showNavigation={false}
      />
      <WrapButton className="mt-10" href="/docs/components/card-carousel">
        Explore Now
      </WrapButton>
    </div>
  );
};

export default Hero;
