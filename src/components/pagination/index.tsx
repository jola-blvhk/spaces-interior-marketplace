"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";

const boxClass =
  "flex h-9 min-w-9 items-center justify-center rounded-[10px] border px-1 text-sm md:h-11 md:min-w-11 md:text-base";

interface PaginationProps {
  page: number;
  pageCount: number;
}
const Pagination: React.FC<PaginationProps> = ({ page, pageCount }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  if (pageCount <= 1) return null;

  // Keep anything else in the address, such as the search words.
  const hrefFor = (target: number) => {
    const params = new URLSearchParams(searchParams);
    if (target === 1) params.delete("page");
    else params.set("page", String(target));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  // The first and last pages, plus the ones around the current page.
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1).filter(
    (number) =>
      number === 1 || number === pageCount || Math.abs(number - page) <= 1
  );

  const arrow = (target: number, label: string, icon: React.ReactNode) =>
    target < 1 || target > pageCount ? (
      <span
        aria-hidden
        className={`${boxClass} border-[#D9D9D9] text-[#C6C6C6]`}
      >
        {icon}
      </span>
    ) : (
      <Link
        href={hrefFor(target)}
        aria-label={label}
        className={`${boxClass} border-[#D9D9D9] text-secondary-green-100 hover:bg-secondary-green-100/10`}
      >
        {icon}
      </Link>
    );

  return (
    <nav aria-label="Pages" className="mt-12 md:mt-16">
      <ul className="flex items-center justify-center gap-1 md:gap-2">
        <li>
          {arrow(page - 1, "Previous page", <IoChevronBackOutline aria-hidden />)}
        </li>
        {pages.map((number, index) => {
          const isCurrent = number === page;
          const skipped = index > 0 && number - pages[index - 1] > 1;
          return (
            <React.Fragment key={number}>
              {skipped && (
                <li aria-hidden className="md:px-1 text-primary-black-90">
                  …
                </li>
              )}
              <li>
                <Link
                  href={hrefFor(number)}
                  aria-label={`Page ${number}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`${boxClass} ${
                    isCurrent
                      ? "border-secondary-green-100 bg-secondary-green-100 text-white"
                      : "border-[#D9D9D9] text-primary-black-90 hover:bg-secondary-green-100/10"
                  }`}
                >
                  {number}
                </Link>
              </li>
            </React.Fragment>
          );
        })}
        <li>
          {arrow(page + 1, "Next page", <IoChevronForwardOutline aria-hidden />)}
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
