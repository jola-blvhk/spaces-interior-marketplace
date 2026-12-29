import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";

import SwiperCore from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import vendor1Image from "/public/assets/vendors/vendor1.webp";
import vendor2Image from "/public/assets/vendors/vendor2.webp";
import vendor3Image from "/public/assets/vendors/vendor3.webp";
import vendor4Image from "/public/assets/vendors/vendor4.webp";
import vendor5Image from "/public/assets/vendors/vendor5.webp";
import product1Image from "/public/assets/products/product1.webp";
import product2Image from "/public/assets/products/product2.webp";
import product3Image from "/public/assets/products/product3.webp";
import product4Image from "/public/assets/products/product4.webp";
import product5Image from "/public/assets/products/product5.webp";

type VendorImage =
  | typeof vendor1Image
  | typeof vendor2Image
  | typeof vendor3Image
  | typeof vendor4Image
  | typeof vendor5Image;
type ProductImage =
  | typeof product1Image
  | typeof product2Image
  | typeof product3Image
  | typeof product4Image
  | typeof product5Image;

type SlideImage = VendorImage | ProductImage;
export enum SlideType {
  Product = "product",
  Vendor = "vendor",
}

export interface VendorProductSlideProps {
  type: SlideType;
}
export const VendorProductSlide: React.FC<VendorProductSlideProps> = ({
  type,
}) => {
  const [images, setImages] = useState<SlideImage[]>([]);

  useEffect(() => {
    if (type === "vendor") {
      setImages([vendor1Image, vendor2Image, vendor3Image, vendor4Image, vendor5Image]);
    } else if (type === "product") {
      setImages([
        product1Image,
        product2Image,
        product3Image,
        product4Image,
        product5Image,
      ]);
    }
  }, [type]);

  const [imagesPerPage, setImagesPerPage] = useState(2);
  const [windowWidth, setWindowWidth] = useState<number>(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    window.addEventListener("resize", () => setWindowWidth(window.innerWidth));

    return () => {
      window.removeEventListener("resize", () =>
        setWindowWidth(window.innerWidth)
      );
    };
  }, []);

  useEffect(() => {
    if (windowWidth < 450) {
      setImagesPerPage(2);
    } else if (windowWidth < 600) {
      setImagesPerPage(3);
    } else if (windowWidth < 768) {
      setImagesPerPage(4);
    } else {
      setImagesPerPage(5);
    }
  }, [windowWidth]);

  const widthForImages = windowWidth / imagesPerPage - 10;

  SwiperCore.use([Autoplay, EffectFade]);

  return (
    <div
      className={`max-width-section w-fit m-auto  py-2 md:py-5 text-primary-black-100`}
    >
      <Swiper
        spaceBetween={20}
        slidesPerView={imagesPerPage}
        speed={500}
        loop={true}
        navigation
        autoplay={{ delay: 2000 }}
        style={{
          maxWidth:
            windowWidth > 1500
              ? 1500
              : windowWidth > 1028
              ? windowWidth - 128
              : windowWidth > 768
              ? windowWidth - 96
              : windowWidth - 40,
        }}
        className="my-auto h-fit"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="my-auto max-w-fit">
            <div className="w-fit">
              <Image
                src={image}
                loading="eager"
                sizes={`${Math.max(Math.ceil(widthForImages), 1)}px`}
                style={{ width: Math.max(widthForImages, 0) }}
                alt={
                  type === "vendor"
                    ? `vendor ${index + 1}`
                    : `product ${index + 1}`
                }
                className="h-full object-contain "
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
