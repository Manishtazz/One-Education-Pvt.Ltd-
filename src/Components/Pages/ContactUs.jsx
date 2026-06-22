import React, { useEffect, useState } from "react";
import ContactCard from "../ContactCard";
import { IoTimeOutline } from "react-icons/io5";
import Footers from "../Footers";
import ThankYouCard from "../ThankYouCard";

const ContactUs = () => {
  const [isSubmit, setIsSubmit] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
  };
  return (
    <div className="w-full h-screen absolute top-16">
      <ThankYouCard isVisible={isSubmit} onClose={() => setIsSubmit(false)} />
      
      {/* section 1st  */}
      <section className="bg-[url(./Contact.png)] w-full bg-cover lg:h-130 h-40  text-white flex items-center lg:px-50 px-4">
        <div className="lg:w-220 w-auto flex flex-col gap-4 ">
          <h1 className="conthrax-regular lg:text-4xl">
            Let's Plan Your Study Abroad Journey Together
          </h1>
          <p className="lg:text-xl text-xs lg:w-122 w-auto">
            Our expert counselors are ready to guide you every step of the way
            -from course selection to visa approval
          </p>
        </div>
      </section>

      {/* section 2  */}

      <section className="grid lg:grid-cols-4 grid-cols-2 bg-[#eff2f7] h-auto w-full py-10 lg:px-50 px-4 lg:gap-20 gap-4">
        <ContactCard />
      </section>

      {/* section 3rd  */}

      <section className=" h-auto w-full bg-[#fafafb] py-4 lg:px-50 px-4">
        <div className="grid lg:grid-cols-2 grid-cols-1 border border-black/40 gap-8 rounded-3xl w-full py-10">
          {/* right side form */}
          <form
            onSubmit={handleSubmit}
            className="border border-gray-200 w-full p-4 rounded-3xl space-y-4 "
          >
            <header>
              <h1 className="text-xl lg:text-4xl font-semibold ">
                Have a <span className="text-[#44b037]">Question?</span> Drop Us{" "}
                <br /> <span>a Message</span>
              </h1>
              <p className="text-sm lg:text-xl">
                Combining academic excellence with strategic global placement to
                secure your professional future.
              </p>
            </header>

            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-2 lg:justify-between mt-10">
                <div className="flex flex-col gap-2  lg:w-full lg:h-auto   ">
                  <label className="text-[12px] lg:text-xl" htmlFor="">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="placeholder-gray-400 text-[12px] lg:text-sm outline-green-500 border border-black/30 outline-none bg-white rounded-lg px-2 lg:py-4 py-2"
                  />
                </div>
                <div className="flex flex-col gap-2  lg:w-full lg:h-auto   ">
                  <label className="text-[12px] lg:text-xl" htmlFor="">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Xyzcompany@gmail.com"
                    className="placeholder-gray-400 text-[12px] lg:text-sm outline-green-500 border border-black/30 outline-none bg-white rounded-lg px-2 lg:py-4 py-2"
                  />
                </div>

                <div className="flex flex-col gap-2  lg:w-full lg:h-auto  ">
                  <label className="text-[12px] lg:text-xl" htmlFor="">
                    Phone Number<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="placeholder-gray-400 text-[12px] lg:text-sm outline-green-500 border border-black/30 outline-none bg-white rounded-lg px-2 lg:py-4 py-1"
                  />
                </div>
                <div className="flex flex-col gap-2  lg:w-full lg:h-auto  ">
                  <label className="text-[12px] lg:text-xl" htmlFor="">
                    Message
                  </label>
                  <textarea
                    name="text"
                    placeholder="If any message ..."
                    className="bg-white text-[10px] lg:text-xl h-50 w-full rounded-md px-2 py-1 outline-none border border-black/30 "
                  ></textarea>
                </div>
              </div>
              <button
                className="rounded-2xl bg-[#44b037] text-center text-white text-2xl py-4 hover:bg-[#3ba031] transition-colors"
              >
                {isSubmit ? "Submited" : "Submit"}
              </button>
            </div>
          </form>

          {/* left side div */}

          <div className="  w-full  rounded-3xl">
            <header className="p-4">
              <h1 className="text-xl lg:text-4xl font-semibold ">
                Visit our <span className="text-[#44b037]">office</span>
              </h1>
              <p className="text-sm lg:text-xl">
                Combining academic excellence with strategic global placement to
                secure your professional future.
              </p>
            </header>

            <div className="rounded-3xl  overflow-hidden">
              <div className="w-full h-auto  flex flex-col  ">
                <img src="./map.png" alt="map" className="w-full  " />
                <div className="w-full flex gap-6 pt-10 px-4 pb-2 bg-white ">
                  <div className=" text-2xl">
                    <IoTimeOutline className="w-8 h-8 " />
                  </div>
                  <div>
                    <h1 className=" font-medium text-xl ">Office hours</h1>
                    <p>Sunday - Friday</p>
                    <p>6:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}

      <Footers />
    </div>
  );
};

export default ContactUs;
