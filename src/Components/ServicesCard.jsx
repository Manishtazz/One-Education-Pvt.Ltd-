import React from "react";
import cardDetails from "../data/CardDetails";
const ServicesCard = () => {
  return (
    <>
      {cardDetails.map((card) => (
        <div className="rounded-xl border md:w-130 w-85  p-10 lg:flex md:flex-row flex-col items-center justify-center ">
          <div className="flex md:gap-4 gap-2   ">
        
            <span className={`flex justify-center items-center p-2 h-12 rounded-full ${card.bgcolor} ${card.text}`} > {card.icon }</span>
            <div className="space-y-4">
            <h1 className="font-medium lg:text-2xl text-sm">{card.heading}</h1>
            <p className="md:text-xl text-[10px]">{card.paragraph}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default ServicesCard;
