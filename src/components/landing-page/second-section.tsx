import Image from "next/image";
import React from "react";
import Button from "../button";
import Cart from "../../assets/icons/cart.svg";
import SmoothBackground from "/public/assets/background-images/smoothTexture.webp";
import Link from "next/link";
import { ROUTES } from "@/app/utils/routes";
import { topProducts } from "@/app/utils/allProducts";

const SecondSection = () => {
  return (
    <div className={`relative  z-20 md:py-4  w-full m-auto h-full  `}>
      <div className={`relative   z-40 m-auto  py-8 md:py-10 px-1 md:px-3 `}>
        <h1 className="text-center text-secondary-green-90 font-medium text-xl md:text-3xl lg:text-4xl tracking-wide">
          Top Products
        </h1>
        <div className="grid grid-cols-2 lg:grid-cols-5 py-6 md:py-12 justify-between gap-1 md:gap-3">
          {topProducts.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.id}`}
              className="w-full h-full"
            >
              <Image
                src={product.image}
                width={400}
                height={400}
                alt={product.name}
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover w-full aspect-square"
              />
            </Link>
          ))}
        </div>
        <div className="m-auto w-[50%] md:w-[180px]">
          <Button title="Shop now" icon={Cart} href={ROUTES.TopProducts} />
        </div>
      </div>

      <Image
        src={SmoothBackground}
        alt=""
        sizes="100vw"
        className="w-full object-cover h-auto"
        fill={true}
      />
    </div>
  );
};

export default SecondSection;
