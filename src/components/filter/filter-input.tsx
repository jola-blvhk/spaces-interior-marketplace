"use client";

import React, { useEffect, useState } from "react";

interface FilterInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange" | "onBlur"
  > {
  value: string;
  onValueChange: (value: string) => void;
}

// A text box for a filter kept in the address. The address updates a moment
// after each key, so show what was typed until the shopper leaves the box.
const FilterInput: React.FC<FilterInputProps> = ({
  value,
  onValueChange,
  ...props
}) => {
  const [typed, setTyped] = useState<string | null>(null);

  useEffect(() => {
    const showAddress = () => setTyped(null);
    window.addEventListener("popstate", showAddress);
    return () => window.removeEventListener("popstate", showAddress);
  }, []);

  return (
    <input
      {...props}
      value={typed ?? value}
      onChange={(e) => {
        setTyped(e.target.value);
        onValueChange(e.target.value);
      }}
      onBlur={() => setTyped(null)}
    />
  );
};

export default FilterInput;
