import Image from "next/image";
import React from "react";

const Client = () => {
  return (
    <div className="px-4 mt-24 mb-28">
      <div className="max-w-[220px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[500px] mx-auto overflow-hidden">
        <Image
          src="/client.svg"
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto object-contain"
          alt="client"
        />
      </div>
    </div>
  );
};

export default Client;
