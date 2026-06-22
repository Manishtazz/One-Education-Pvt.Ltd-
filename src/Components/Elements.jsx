import React from "react";
import Data from "../data/elemData";

const Elements = () => {
  return (
    <>
      {Data.map((Data) => (
        <div className="flex flex-col items-center justify-center w-24 h-[124px]">
          <div className="lg:text-4xl text-xl">{Data.icon}</div>
          <h1 className="lg:text-2xl text-sm font-bold"> {Data.number}</h1>

          <p className="lg:text-xl text-xs">{Data.text}</p>
        </div>
      ))}
    </>
  );
};

export default Elements;
