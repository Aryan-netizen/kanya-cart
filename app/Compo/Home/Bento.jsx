import Image from "next/image";
import React from "react";

const Bento = () => {
  return (
    <div className="mt-22 mb-31">
      <div className="flex flex-col justify-center items-center">
        <div className="flex flex-col gap-1 mx-auto">
          <h3 className="text-[32px] text-center opacity-85 font-bold tracking-tight">
            Testimonials
          </h3>
          <p className="text-center w-[80%] md:w-[50%] text-gray-500 mx-auto text-xl">
            Join hundreds of successful retailers who trust Kanyakart for
            quality and consistency.From daily wear to festive styles, our
            collections are crafted to sell and satisfy.Let’s grow your business
            with fashion that delivers — every time.
          </p>
        </div>
        <div className="w-310 h-230 mt-12">
          <div className="flex h-full w-full items-center justify-center">
            <div className="grid h-full w-full gap-4 p-2 grid-cols-4 grid-rows-3">
              <div className="col-span-2 row-span-2 bg-pink-200  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card3/image2.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-lime-200  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card3/image1.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-yellow-200  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image1.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-red-300  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image2.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-green-200  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image3.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-red-200  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image4.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-gray-200  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image5.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-yellow-100  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image1.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>

              <div className="col-span-1 row-span-1 bg-yellow-300  flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                <Image src="/card2/image2.svg" width={0} height={0} className="w-full h-auto object-cover overflow-hidden" alt="logo"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Bento;
