import React, { useState } from "react";

import Footers from "../Footers";
import ThankYouCard from "../ThankYouCard";

const AdmissionForm = () => {
   const [isSubmit, setIsSubmit] = useState(false);
  
    const handleSubmit = (e) => {
      e.preventDefault();
      setIsSubmit(true);
    };
  
    
  return (
    <div>
      
       <ThankYouCard isVisible={isSubmit} onClose={() => setIsSubmit(false)} />
      <section id="section1" className="max-w-full mt-20">
        <div className=' bg-[url("./Frame.png")] bg-no-repeat bg-cover lg:h-150 h-30 relative flex items-center'>
          <div className="absolute  text-white lg:left-50 left-10 flex flex-col items-center ">
            <h1 className="font-bold lg:text-6xl text-shadow-lg text-30  ">Admission Form</h1>
            <p className="font-normal text-[5px] md:text-lg ">
              Start your study abroad journey today..
            </p>
          </div>
        </div>
      </section>

      <section
        id="section2"
        className="w-full h-screen flex flex-col gap-10 items-center bg-white"
      >
        <div className="flex flex-col justify-center items-center mt-10 lg:w-150 w-100 font-extralight">
          <h1 className=" text-[#44B038] font-serif font-bold text-xl tracking-wider">Direct inquiry</h1>
          <h1 className="lg:text-4xl text-sm font-bold  text-center">
            Start Your Application Process Today
          </h1>
          <p className="text-center text-[14px]">
            Submit your details below and our senior consultants will provide a
            personalized roadmap for your journey.
          </p>
        </div>

        <div className="flex flex-col w-full items-center gap-4">
          <form className="lg:w-[80%] w-[95%] lg:h-[350px] h-50 bg-[#EDEDED] rounded-2xl p-6 flex flex-col lg:gap-6 gap-2">
            <div className="flex lg:gap-5 gap-2 items-center ">
              <img src="./Profile.png" alt="logo" className="lg:w-14 w-8" />
              <h1 className="lg:text-xl text-[14px]">Personal details</h1>
            </div>

            <div className="flex gap-5 lg:justify-between">
              <div className="flex flex-col gap-2  lg:w-1/2 lg:h-[95px]  w-40 ">
                <label className="text-[12px] lg:text-xl" htmlFor="">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="placeholder-gray-300 text-[12px] lg:text-xl outline-green-500 outline-none bg-white rounded-md px-2 lg:py-2 py-1"
                />
              </div>
              <div className="flex flex-col gap-2  lg:w-1/2 lg:h-[95px]  w-40 ">
                <label className="text-[12px] lg:text-xl" htmlFor="">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="placeholder-gray-300 text-[12px] lg:text-xl outline-green-500 outline-none bg-white rounded-md px-2 lg:py-2 py-1"
                />
              </div>
            </div>

            <div className="flex gap-5 lg:justify-between">
              <div className="flex flex-col gap-2  lg:w-1/2 lg:h-[95px]  w-40 ">
                <label className="text-[12px] lg:text-xl" htmlFor="">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="placeholder-gray-300 text-[12px] lg:text-xl outline-green-500 outline-none bg-white rounded-md px-2 lg:py-2 py-1"
                />
              </div>
              <div className="flex flex-col gap-2  lg:w-1/2 lg:h-[95px]  w-40 ">
                <label className="text-[12px] lg:text-xl" htmlFor="">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="placeholder-gray-300 text-[12px] lg:text-xl outline-green-500 outline-none bg-white rounded-md px-2 lg:py-2 py-1"
                />
              </div>
            </div>
          </form>

          <form 
           
          className="lg:w-[80%] w-[95%] lg:h-[552px] h-80 bg-[#EDEDED] rounded-2xl p-6 flex flex-col lg:gap-6 gap-2">
            <div className="flex lg:gap-5 gap-2 items-center ">
              <img src="./Profile.png" alt="logo" className="lg:w-14 w-8" />
              <h1 className="lg:text-xl text-[14px]">Educational Background</h1>
            </div>

            <div className="flex gap-5 lg:justify-between">
              <div className="flex flex-col gap-2  lg:w-full lg:h-[95px]  w-40 ">
                <label className="text-[12px] lg:text-xl" htmlFor="">
                  Highest Qualificaton <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="placeholder-gray-300 text-[12px] lg:text-xl outline-green-500 outline-none bg-white rounded-md px-2 lg:py-2 py-1"
                />
              </div>
            </div>

            <label className="text-[12px] lg:text-xl" htmlFor="">
              Preferred Country Or state.{" "}
              <span className="text-red-500">*</span>
            </label>

            <div className="lg:flex grid grid-cols-2  lg:gap-5 gap-2 lg:justify-between">
              <div className="lg:w-1/6 w-30 bg-white lg:px-4 lg:py-4 px-2 py-2 rounded-2xl flex gap-4 ">
                <input type="checkbox" />
                <label>USA</label>
              </div>
              <div className="lg:w-1/6 w-30 bg-white lg:px-4 lg:py-4 px-2 py-2 rounded-2xl flex gap-4 ">
                <input type="checkbox" />
                <label>UK</label>
              </div>
              <div className="lg:w-1/6 w-30 bg-white lg:px-4 lg:py-4 px-2 py-2 rounded-2xl flex gap-4 ">
                <input type="checkbox" />
                <label>Canada</label>
              </div>
              <div className="lg:w-1/6 w-30 bg-white lg:px-4 lg:py-4 px-2 py-2 rounded-2xl flex gap-4 ">
                <input type="checkbox" />
                <label>Australia</label>
              </div>
            </div>

            <label className="text-[12px] lg:text-xl">
              Additional Information (optional){" "}
              <span className="text-red-500">*</span>
            </label>
            <textarea
              name="text"
              placeholder="Mention any Specific interssts Or questions"
              className="bg-white text-[10px] lg:text-xl h-50 w-full rounded-md px-2 py-1 outline-none"
            ></textarea>
          </form>
          <form  onSubmit={handleSubmit} className="text-center">
           
         
            <button
                className="rounded-2xl  bg-[#44b037] text-center text-white text-2xl py-4 px-6 hover:bg-[#3ba031] transition-colors"
              >
                
                {isSubmit ? "Submited" : "Submit"}
              </button>
            <p className="text-[12px] lg:text-xl w-70 lg:w-full">
              By Submitting you agree to our terms of services and privacy
              policy
            </p>
          </form>
            <div className="flex flex-col w-full">
          

         

        <Footers/>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionForm;
