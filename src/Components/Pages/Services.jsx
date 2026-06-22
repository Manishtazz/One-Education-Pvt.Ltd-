import React from "react";
import { useNavigate } from "react-router-dom";
import Elements from "../Elements";
import ServicesCard from "../ServicesCard";
import ServicesInfoCard from "../ServicesInfo";
import SupportServiceCard from "../SupportServiceCard";
import Footers from "../Footers";

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="absolute top-18 w-full h-screen">
      {/* section 1st */}
      <section className="h-auto w-full   ">
        <div className='bg-[url("./services.png")] bg-cover w-full lg:pl-50 pl-5 lg:h-100 h-50 flex  items-center relative'>
          <div className="  left-5 lg:h-auto w-auto lg:w-180 space-y-4">
            <h1 className="lg:text-4xl conthrax-regular text-[#44b037] text-xl ">
              Our Services
            </h1>
            <hr className="bg-[#44b037] h-1 border-0 w-20 rounded-3xl " />
            <p className="lg:text-xl text-[10px] w-full text-white ">
              End-to-end support for your study abroad journey. From counseling
              to landing in your dream destination..
            </p>
          </div>
        </div>
      </section>

      {/* 2nd section */}
      <section className="w-full flex flex-col gap-10 py-5">
        <div className="flex flex-col justify-center items-center p-4 gap-4">
          <header className="flex flex-col lg:w-151 w-full gap-2 justify-center items-center text-center">
            <h1 className="conthrax-regular  text-green-600">Our strategy</h1>
            <p className="lg:text-5xl text-center text-xl font-semibold">
              {" "}
              Your Roadmap to Global Success
            </p>
            <p>
              A streamlined four-phase approach designed to guide you from
              initial consultation to final enrollment.
            </p>
          </header>
        </div>
        <div className=" grid lg:grid-cols-3 p-4 grid-cols-2 md:grid-cols-2 gap-3 lg:space-y-0 space-y-4 h-auto lg:px-50 px-5  lg:gap-3">
          <ServicesInfoCard />
        </div>
      </section>

      {/* 3rd section */}

      <section className="w-full flex flex-col gap-10 py-5">
        <div className="flex flex-col justify-center items-center p-4 gap-4">
          <header className="flex flex-col lg:w-151 w-full gap-2 justify-center items-center text-center">
            <h1 className="conthrax-regular  text-green-600">
              Expert Assistance
            </h1>
            <p className="lg:text-5xl text-center text-xl font-semibold">
             
              Comprehensive Support Services
            </p>
            <p>
              From visa documentation to scholarship scouting, we manage every
              detail of your educational transition.
            </p>
          </header>
        </div>
        <div className="grid lg:grid-cols-3 grid-cols-1 px-5 lg:px-50 gap-10">
          <SupportServiceCard />
        </div>
      </section>

      {/* 4th section */}

      <section className="bg-[#e6f1f4] w-full h-auto  grid lg:grid-cols-2 grid-cols-1 p-10 lg:items-center lg:px-50 px-5 space-y-5 lg:gap-30">
        <div>
          <img src="./service.png" alt="img" className="rounded-lg" />
        </div>

        <div className="flex flex-col lg:gap-10 space-y-4 lg:w-180 w-full">
          <h1 className="lg:text-5xl text-[#2b2a29] text-2xl font-semibold ">
            Assistance in selection to enrollment, based on your preferences.
          </h1>
          <p className="lg:text-xl text-sm ">
            At One Consultants Ltd we help students get admissions into
            universities and colleges that best suit their personal, academic,
            financial and other parameters.
          </p>

          {/* number elements */}
          <div className="flex space-x-5 lg:gap-20">
            <div className="lg:w-34 w-66">
              <h1 className="lg:text-3xl font-bold">40,000+</h1>
              <p className="lg:text-xl text-xs">Annual students walk-ins</p>
            </div>
            <div className=" lg:w-34 w-66">
              <h1 className="lg:text-3xl font-bold">10,000+</h1>
              <p className="lg:text-xl text-xs">Institutional Tie -ups</p>
            </div>
            <div className=" lg:w-34 w-66">
              <h1 className="lg:text-3xl font-bold">500+</h1>
              <p className="lg:text-xl text-xs">Programs Available</p>
            </div>
          </div>

          <button onClick={() => navigate('/free_consultant')} className="bg-[#45af38] text-white rounded-xl lg:px-4 lg:py-4 px-2 py-2 text-[10px] lg:text-xl md:w-1/2 sm:w-1/3 w-40 hover:bg-[#369d2c] transition duration-300">
            <p>Book a free consultation</p>
          </button>
        </div>
      </section>

      {/* footer */}

      <Footers/>
    </div>
  );
};

export default Services;
