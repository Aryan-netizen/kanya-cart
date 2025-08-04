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
    <div className="pt-36">
      <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col gap-1 mx-auto">
                <h3 className="text-[32px] text-center opacity-85 font-bold tracking-tight">
                  Collection Highlights
                </h3>
                <p className="text-center text-gray-500 mx-auto text-xl">Find the perfect look for every occasion.</p>
            </div>
          </div>
      <CardCarousel2
        images={images}
        autoplayDelay={2000}
        showPagination={true}
        showNavigation={true}
      />
      <WrapButton className="mt-10" href="/docs/components/card-carousel">
        Explore Now
      </WrapButton>
    </div>
  );
};

export default Second;
