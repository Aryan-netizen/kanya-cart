import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <footer className="overflow-hidden drop-shadow-2xl bg-black text-white mt-20 rounded-[32px] md:rounded-[48px] mx-4 md:mx-8">
      <div className="max-w-7xl mx-auto px-6 py-12 md:px-20 md:py-16">
        <div className="flex flex-col md:flex-row justify-between gap-12">

          {/* Logo and Description */}
          <div className="md:w-1/3 flex flex-col gap-4">
            <a href="/" className="flex flex-col items-start gap-4">
              <Image
                src="/logo.svg"
                alt="Logo"
                width={155}
                height={40}
                className="w-[155px] h-auto"
              />
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                B2B Salwar Suit Manufacturer based in Ahmedabad, delivering premium, South-fit ethnic wear trusted by retailers across India.
              </p>
            </a>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4">
              {["#", "#", "#"].map((link, i) => (
                <a key={i} href={link} className="text-gray-500 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor">
                    {/* Dummy path, replace with actual icons if needed */}
                    <circle cx="10" cy="10" r="8" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Grid Links */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 w-full">
            {/* Link Column */}
            {[
              {
                title: "Our Products",
                links: [
                  "The Support Suite",
                  "The Sales Suite",
                  "Support",
                  "Guide",
                ],
              },
              {
                title: "Top Feature",
                links: [
                  "Ticketing System",
                  "Knowledge Base",
                  "Community Forums",
                  "Help Desk Software",
                ],
              },
              {
                title: "Resources",
                links: [
                  "Product Support",
                  "Request Demo",
                  "Library",
                  "Peoplepower Blog",
                ],
              },
              {
                title: "Company",
                links: ["About Us", "Category", "Trending", "Top Collect"],
              },
            ].map((section, i) => (
              <div key={i}>
                <h2 className="mb-4 text-md md:text-lg font-semibold uppercase">
                  {section.title}
                </h2>
                <ul className="text-gray-400 text-sm md:text-base flex flex-col gap-2">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="hover:underline">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="my-10 border-gray-700" />

        {/* Bottom Note */}
        <div className="text-center text-xs md:text-sm text-gray-500">
          © 2025{" "}
          <a href="/" className="hover:underline font-medium">
            Kanya Kart
          </a>{" "}
          - All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
