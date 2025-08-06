import Image from "next/image";
import React from "react";

const Update = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center max-w-7xl mx-auto overflow-hidden text-white mt-12 p-4 md:p-none bg-[#44723E]">
      
      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <Image
          src="/update.svg"
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto object-contain"
          alt="update"
        />
      </div>

      {/* Text Section */}
      <div className="w-full md:w-1/2 flex flex-col gap-4 justify-center items-start mt-6 md:mt-0 px-4 md:px-8">
        <h1 className="text-3xl md:text-5xl font-bold">Stay Updated</h1>
        <p className="text-base md:text-lg">
          Get alerts on new collections, offers, and ready stock availability.
        </p>
        <div className="flex flex-col sm:flex-row w-full gap-4">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-grow bg-white text-black rounded-lg px-4 py-3"
          />
          <button className="bg-[#275221] rounded-lg px-4 py-3 flex justify-center items-center">
            <svg
              width="26"
              height="27"
              viewBox="0 0 26 27"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M24.71 13.0012L1.75 25.0112V15.4999L11.75 12.9999L1.75 10.2424V0.992432L24.71 13.0012Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Update;
