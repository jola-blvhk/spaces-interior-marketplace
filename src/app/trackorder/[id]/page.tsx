"use client";

import RootLayout from "@/components/Layout";
import dynamic from "next/dynamic";
import React, { use } from "react";
const TrackOrderPage = dynamic(() => import("@/components/track-order-page"), {
  ssr: false,
});

const TrackOrder = ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = use(params);

  return (
    <>
      <title>Track Order | Spaces</title>
      <RootLayout>
        <div className=" pt-24 md:pt-32 ">
          <TrackOrderPage trackingNumber={id} />
        </div>
      </RootLayout>
    </>
  );
};

export default TrackOrder;
