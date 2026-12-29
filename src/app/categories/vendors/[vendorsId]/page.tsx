import RootLayout from "@/components/Layout";
import VendorsCategoriesPage from "@/components/categories-page/vendor-categories-page";
import React from "react";
import Yellowcraft from "/public/assets/vendors-categories/yellowcraft.svg";
import Beveledge from "/public/assets/vendors-categories/beveledge.webp";
import WoodTerritory from "/public/assets/vendors-categories/wood.webp";
import FurnitureSquare from "/public/assets/vendors-categories/furnituresquare.webp";
import Candl from "/public/assets/vendors-categories/candl.webp";
import Empreyer from "/public/assets/vendors-categories/emperyer.webp";

const VendorLogos = [
  {
    name: "Yellowcraft",
    image: Yellowcraft,
  },
  {
    name: "Beveledge",
    image: Beveledge,
  },
  {
    name: "Wood Territory",
    image: WoodTerritory,
  },
  {
    name: "Furniture Square",
    image: FurnitureSquare,
  },
  { name: "Candl", image: Candl },
  { name: "Empreyer", image: Empreyer },
];

const VendorsCategories = async ({
  params,
}: {
  params: Promise<{ vendorsId: string }>;
}) => {
  const vendorName = decodeURIComponent((await params).vendorsId);
  const logo = VendorLogos.find((vendor) => vendor.name === vendorName);

  return (
    <>
      <title>{`${vendorName} | Spaces`}</title>
      <RootLayout>
        <div className="pt-24 md:pt-32">
          <VendorsCategoriesPage
            title={vendorName}
            vendorSrcLogo={logo && logo?.image}
          />
        </div>
      </RootLayout>
    </>
  );
};

export default VendorsCategories;
