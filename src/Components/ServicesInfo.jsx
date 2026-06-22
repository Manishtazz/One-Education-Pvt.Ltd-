import React from "react";
import ServicesCard from "../data/ServicesCard";

const ServicesInfoCard = () => {
  return (
    <>
      {ServicesCard.map((data) => (
        <div className="bg-white border pb-4 border-black/40 s  shadow-lg rounded-2xl lg:h-auto h-36 lg:w-full space-y-4">
          <figure
            className={`flex justify-center  items-center shadow-3xl rounded-full lg:w-20 w-8 lg:h-20 h-8 ${data.bgcolor} `}
          >
            <h1 className={`lg:text-3xl  text-sm inter-uniquifier ${data.textcolor}`}>{data.Number}</h1>
          </figure>
          <div className=" space-x-1 lg:space-y-2 p-2 w-auto">
            <h1 className="lg:text-2xl text-sm font-medium">{data.title}</h1>
            <p className=" lg:text-xl text-sm line-clamp-3 break-words">{data.text}</p>
          </div>
        </div>
      ))}
    </>
  );
};

export default ServicesInfoCard;
