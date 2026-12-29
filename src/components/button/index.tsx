import Image from "next/image";
import Link from "next/link";
import React from "react";
import Rug from "/public/assets/background-images/rugTexture.webp";

interface ButtonProps {
  backgroundImage?: boolean;
  onclick?: () => void;
  href?: string; // Renders a link instead of a button
  title: string;
  icon?: string;
  greenBackground?: boolean;
  lightGreenBackground?: boolean;
  blackBackground?: boolean;
  className?: string; // Add className prop
}

const Button: React.FC<ButtonProps> = ({
  backgroundImage,
  title,
  onclick,
  href,
  icon,
  greenBackground,
  lightGreenBackground,
  blackBackground,
  className, // Destructure className prop
}) => {
  const classes = `tracking-wide py-3 md:py-4 ${className || ""} ${
        icon && "text-primary-black-100 bg-white"
      }
      px-6 text-sm md:text-base ${
        greenBackground &&
        "bg-secondary-green-100 text-primary-white-100 hover:bg-secondary-green-100/50"
      } ${lightGreenBackground && "bg-secondary-green-100/50"} ${
        blackBackground &&
        " bg-primary-black-100 text-primary-white-100 border hover:border-[#d9d9d9]  hover:bg-primary-white-100 hover:text-primary-black-100"
      }
      w-full relative rounded-[8.72px] cursor-pointer md:rounded-[15px] ${
        backgroundImage && "bg-[#93A58D] text-primary-white-100"
      } ${icon ? "flex gap-2 items-center justify-center" : "text-center"}`;
  const content = (
    <>
      <p className={`relative z-20`}>{title}</p>
      {backgroundImage && (
        <Image
          src={Rug}
          alt=""
          loading="eager"
          sizes="450px"
          className="rounded-[8.72px] md:rounded-[15px] w-full object-cover h-auto"
          fill={true}
        />
      )}
      {icon && (
        <Image src={icon} alt="icon" className="w-4 h-4 md:w-6 md:h-6" />
      )}
    </>
  );

  return href ? (
    <Link href={href} className={`block ${classes}`}>
      {content}
    </Link>
  ) : (
    <button className={classes} onClick={onclick}>
      {content}
    </button>
  );
};

export default Button;
