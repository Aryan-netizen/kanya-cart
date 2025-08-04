import Image from "next/image";
import React from "react";

const Feature = () => {
    const images = [
    { src: "/card3/image2.svg", alt: "Authentic" },
    { src: "/card3/image1.svg", alt: "Quality" },
    { src: "/card3/image3.svg", alt: "Affordability" },
  ];
  return (
    <div className="mt-22 mb-31">
      <div className="flex flex-col justify-center items-center">
        <div className="flex flex-col gap-1 mx-auto">
          <h3 className="text-[32px] text-center opacity-85 font-bold tracking-tight">
            Why Choose Kanya Kart?
          </h3>
          <p className="text-center w-[70%] text-gray-500 mx-auto text-xl">
            Kanyakart is a B2B ethnic wear manufacturer from Ahmedabad,
            specializing in premium yet affordable Salwar Suits. With in-house
            production and a strong textile legacy, we deliver South-fit styles
            that blend tradition and comfort. Trusted by 1000+ retailers for
            quality, design, and ready stock availability.
          </p>
        </div>
      </div>
      <div>
        <div className="flex justify-center items-center max-w-6xl mx-auto gap-8 mt-11">
          {images.map((image, index) => (
            <div className="w-100 h-175">
              <Image
                src={image.src}
                width={400}
                height={702}
                className="w-full h-full object-cover"
                alt={image.alt}
              />
              <h3 className="text-[32px] text-center mt-4 tracking-tight">
                {image.alt}
          </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feature;
