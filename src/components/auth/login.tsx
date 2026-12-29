"use client";

import React from "react";
import InputField from "../input/input";
import Button from "../button";
import useToast from "@/hooks/useToast";
import ThirdPartyAuth from "./third-party-auth";

const Login = () => {
  const { showComingSoon } = useToast();
  return (
    <>
      <form
        className="m-auto h-fit space-y-6 md:space-y-8  mt-12 md:mt-14 "
        onSubmit={(e) => {
          e.preventDefault();
          showComingSoon("Login is");
        }}
      >
        <InputField label="Email Address" placeholder="xyz@example.com" />
        <InputField label="Password" isPassword placeholder="**********" />
        <Button title="Log in" blackBackground />
      </form>

      <p className="text-center text-xs md:text-sm lg:text-base mt-4 md:mt-6 ">
        Forgot password?
      </p>
      {/* Third Party Authentication */}
      <div className="mt-10 md:mt-14">
        <ThirdPartyAuth />
      </div>
    </>
  );
};

export default Login;
