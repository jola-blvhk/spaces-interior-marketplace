"use client";

import RootLayout from "@/components/Layout";
import dynamic from "next/dynamic";
import React from "react";
const ProfilePage = dynamic(() => import("@/components/profile-page"), {
  ssr: false,
});

const Profile = () => {
  return (
    <>
      <title>Profile | Spaces</title>
      <RootLayout>
        <div className="  pt-24 md:pt-32">
          <ProfilePage />
        </div>
      </RootLayout>
    </>
  );
};

export default Profile;
