"use client";

import RootLayout from "@/components/Layout";
import dynamic from "next/dynamic";
import React from "react";
const FaqsPage = dynamic(() => import("@/components/faqs-page"), {
  ssr: false,
});

const Faqs = () => {
  return (
    <>
      <title>Faqs | Spaces</title>
      <RootLayout>
        <div className=" pt-20 md:pt-24 ">
          <FaqsPage />
        </div>
      </RootLayout>
    </>
  );
};

export default Faqs;
