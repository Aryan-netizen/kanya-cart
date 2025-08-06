"use client";
import React from "react";
import Hero from "../../../components/Home/Hero";
import Second from "../../../components/Home/Second";
import Feature from "../../../components/Home/Feature";
import Bento from "../../../components/Home/Bento";
import Client from "../../../components/Home/Client";
import Update from "../../../components/Home/Update";

const Page = () => {
  return (
    <main className="w-full overflow-x-hidden">
      <Hero />
      <Second />
      <Feature />
      <Bento />
      <Client />
      <Update />
    </main>
  );
};

export default Page;
