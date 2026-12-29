import Image, { StaticImageData } from "next/image";
import React from "react";

interface BannerProps {
  imageSrc?: StaticImageData;
}
const Banner: React.FC<BannerProps> = ({ imageSrc }) => {
  return (
    <div className="border-y border-[#D6D6D6] h-24 md:h-32 lg:h-52">
      {imageSrc && (
        <Image
          src={imageSrc}
          alt="logo"
          sizes="260px"
          loading="eager"
          className="mx-auto h-full w-auto object-contain"
        />
      )}
    </div>
  );
};

export default Banner;
