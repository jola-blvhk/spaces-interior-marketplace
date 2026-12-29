import RootLayout from "@/components/Layout";
import TrackOrderPage from "@/components/track-order-page";
import React from "react";

const TrackOrder = () => (
  <RootLayout>
    <title>Track Order | Spaces</title>
    <div className=" pt-24 md:pt-32 ">
      <TrackOrderPage />
    </div>
  </RootLayout>
);

export default TrackOrder;
