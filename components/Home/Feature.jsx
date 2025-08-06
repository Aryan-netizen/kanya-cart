import Image from "next/image";
import React from "react";

const Feature = () => {
  const images = [
    { src: "/card3/image2.svg", alt: "Authentic" },
    { src: "/card3/image1.svg", alt: "Quality" },
    { src: "/card3/image3.svg", alt: "Affordability" },
  ];

  return (
    <div className="mt-16 mb-24 px-4">
      {/* Heading Section */}
      <div className="flex flex-col justify-center items-center text-center mb-10">
        <h3 className="text-2xl md:text-4xl font-bold tracking-tight opacity-85">
          Why Choose Kanya Kart?
        </h3>
        <p className="mt-4 max-w-3xl text-gray-500 text-base md:text-lg">
          Kanyakart is a B2B ethnic wear manufacturer from Ahmedabad,
          specializing in premium yet affordable Salwar Suits. With in-house
          production and a strong textile legacy, we deliver South-fit styles
          that blend tradition and comfort. Trusted by 1000+ retailers for
          quality, design, and ready stock availability.
        </p>
      </div>

      {/* Image Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {images.map((image, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-full h-auto max-w-sm">
              <Image
                src={image.src}
                width={400}
                height={300}
                className="w-full h-auto object-contain"
                alt={image.alt}
              />
            </div>
            <h3 className="mt-4 text-lg md:text-2xl font-semibold tracking-tight">
              {image.alt}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
