import Image from "next/image";
import React from "react";
import { topProducts } from "@/app/utils/allProducts";
import Button from "../button";
import useToast from "@/hooks/useToast";

interface OrderStatusProps {
  status: string;
  orderId: string;
  cancelDate: string;
}

const OrderStatus: React.FC<OrderStatusProps> = ({
  status,
  orderId,
  cancelDate,
}) => {
  const { showComingSoon } = useToast();
  const items = topProducts.slice(0, 4); // Sample order

  const getMessage = () => {
    switch (status) {
      case "Unsuccessful":
        return "Sorry, we were not able to process your order.";
      case "Ongoing":
        return "Congratulations, you have successfully placed your order.";
      case "Successful":
        return "Your order was successfully completed.";
      default:
        return "";
    }
  };

  const getButtonTitle = () => {
    switch (status) {
      case "Unsuccessful":
        return "Retry";
      case "Ongoing":
        return "Track";
      default:
        return "";
    }
  };

  const handleButtonClick = () => {
    if (status === "Unsuccessful") {
      showComingSoon("Retrying an order is");
    } else if (status === "Ongoing") {
      window.location.href = `/trackorder/${orderId}`;
    }
  };

  return (
    <div className="text-primary-black-90 grid gap-y-5 py-6 md:py-4">
      <div className=" space-y-1 md:space-y-0">
        <h3 className="text-base">
          Order Status :{" "}
          <span
            className={`font-medium ${
              status === "Unsuccessful" && "text-[#F84040]"
            } ${status === "Ongoing" && "text-[#74f840]"} ${
              status === "Successful" && "text-[#3771C8]"
            }`}
          >
            {status}
          </span>
        </h3>
        <p className="text-sm">{getMessage()}</p>
      </div>

      <div className="h-auto grid grid-cols-4 w-fit gap-1 md:gap-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="relative  w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-[7.92px] md:rounded-[15px]"
          >
            <Image
              src={item.image}
              className="object-cover rounded-[7.92px] md:rounded-[15px]"
              alt={item.name}
              fill={true}
              sizes="112px"
            />
          </div>
        ))}
      </div>

      <div className="grid gap-y-4 lg:flex justify-between items-center">
        <div className=" text-base md:text-sm">
          <h5>Order ID : {orderId}</h5>
          <h4>Cancel date : {cancelDate}</h4>
        </div>

        {status !== "Successful" && (
          <div className=" md:w-[194px] lg:w-[191px]">
            <Button
              title={getButtonTitle()}
              blackBackground
              onclick={handleButtonClick}
            ></Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderStatus;
