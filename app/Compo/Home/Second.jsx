"use client";
import React from "react";
import { CardCarousel2 } from "../../../components/ui/card-2";
import WrapButton from "../../../components/ui/wrap-button";

const Second = () => {
  const images = [
    { src: "/card2/image1.svg", alt: "Image 1" },
    { src: "/card2/image2.svg", alt: "Image 2" },
    { src: "/card2/image3.svg", alt: "Image 3" },
    { src: "/card2/image4.svg", alt: "Image 4" },
    { src: "/card2/image5.svg", alt: "Image 5" },
  ];

  return (
    <div className="pt-36 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-center items-center text-center max-w-3xl mx-auto">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight opacity-85">
          Collection Highlights
        </h3>
        <p className="text-gray-500 text-base sm:text-lg md:text-xl mt-2">
          Find the perfect look for every occasion.
        </p>
      </div>

      {/* Carousel */}
      <div className="mt-10">
        <CardCarousel2
          images={images}
          autoplayDelay={2000}
          showPagination={true}
          showNavigation={true}
        />
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-10">
        <WrapButton href="/docs/components/card-carousel">
          Explore Now
        </WrapButton>
      </div>
    </div>
  );
};

export default Second;
