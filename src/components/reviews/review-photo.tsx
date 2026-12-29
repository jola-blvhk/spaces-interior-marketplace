"use client";

import Image from "next/image";
import React, { useState } from "react";

// A small photo that opens to the full width of the panel.
const ReviewPhoto = ({ src, name }: { src: string; name: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-label={isOpen ? "Make photo smaller" : "Make photo larger"}
      onClick={() => setIsOpen(!isOpen)}
      className={`relative my-1 aspect-square overflow-hidden rounded-[11px] border border-[#D9D9D9] bg-[#F4F4F2] transition-[width] duration-300 motion-reduce:transition-none md:rounded-[15px] ${
        isOpen ? "w-full cursor-zoom-out" : "w-28 cursor-zoom-in"
      }`}
    >
      <Image
        src={src}
        alt={`Photo from ${name}`}
        fill={true}
        sizes={isOpen ? "400px" : "112px"}
        className="object-cover"
      />
    </button>
  );
};

export default ReviewPhoto;
