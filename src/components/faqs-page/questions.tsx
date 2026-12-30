"use client";

import React, { useState } from "react";
import { FiMinus } from "react-icons/fi";
import { IoIosAdd } from "react-icons/io";
import { faqs } from "./faqs";

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="divide-y divide-secondary-green-100/20">
      {faqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={question}>
            <h2>
              <button
                type="button"
                id={`faq-${index}`}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-secondary-green-100 hover:text-primary-black-90 md:py-5 md:text-base lg:text-lg"
              >
                {question}
                <span
                  aria-hidden
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[8.72px] border md:h-10 md:w-10 md:rounded-[15px] ${
                    isOpen
                      ? "border-[#D9D9D9] text-base text-primary-black-90 md:text-lg"
                      : "border-transparent text-xl md:text-3xl"
                  }`}
                >
                  {isOpen ? <FiMinus /> : <IoIosAdd />}
                </span>
              </button>
            </h2>
            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-${index}`}
              hidden={!isOpen}
              className="pb-5 pr-12 text-sm text-primary-black-90 md:text-base"
            >
              {answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};
