import React from "react";
import { useNavigate } from "react-router-dom";
import ServicesCard from "../ServicesCard";
import Elements from "../Elements";
import Footers from "../Footers";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className=" top-16 overflow-hidden">

        {/* 1st section */}
        <section className="h-auto w-full   ">
          <div className='bg-[url("./about.png")] bg-cover lg:h-100 h-50 w-full flex  items-center relative'>
            <div className="lg:pl-50 pl-4 lg:h-auto  lg:w-1/2 w-full space-y-4">
              <h1 className="lg:text-4xl conthrax-regular text-[#008704] text-xl  ">
                Learn More About Us
              </h1>
              <p className="lg:text-xl text-[10px] w-full text-white ">
                Personalized coaching, proven strategies, and expert trainers to
                help you succeed on your first attempt.
              </p>
            </div>
          </div>
        </section>
        {/* section 2nd */}
        <section className="w-full lg:h-auto lg:p-0    bg-[#e6eaef]  ">
          <div className="lg:flex  lg:flex-row flex-col lg:gap-8 lg:px-45 px-4 lg:py-24 py-2  ">
            <div className="lg:hidden block place-items-center">
              <img src="./about2.png" alt="img" className="w-full rounded" />
            </div>
            <div className="lg:w-1/2 w-full flex flex-col lg:gap-2 space-y-1 p-4 ">
              <h1 className="text-xl">Our Story</h1>
              <h2 className="font-bold lg:text-4xl text-xl">
                Building Pathways for Global Education
              </h2>
              <p className="lg:text-2xl text-[10px]">
                Founded with a vision to revolutionize the consultancy
                landscape, we've grown from a small team of passionate
                professionals to a trusted partner for organizations worldwide.
                Our journey began over a decade ago when our founders recognized
                a gap in the market for truly client-centric, results-driven
                consulting services. Today, we combine deep industry expertise
                with innovative methodologies to deliver exceptional value. We
                believe in building lasting partnerships, not just completing
                projects. Every client success story fuels our commitment to
                excellence and drives us to push the boundaries of what's
                possible in consultancy.
              </p>
              <button onClick={() => navigate('/free_consultant')} className="bg-[#45af38] rounded-xl lg:px-2 lg:py-2 px-2 py-2 text-[10px] lg:text-xl md:w-1/3 sm:w-1/2 w-40 hover:bg-[#369d2c] transition duration-300">
                <p>Book a free consultation</p>
              </button>
            </div>

            <div className="hidden lg:block relative">
              <img src="./about2.png" alt="img" className="w-auto rounded" />

              <div className="absolute sm:-bottom-10 sm:left-12 ">
                <figure className="  flex gap-2 md:gap-4">
                  <div className="bg-white rounded-2xl w-auto flex flex-col lg:px-4 lg:py-2 lg:h-auto  px-2 py-1 ">
                    <h1 className="lg:text-xl text-[10px] font-bold text-green-600">
                      5000+
                    </h1>
                    <p className="text-[6px] md:text-xl">Students Guided</p>
                  </div>
                  <div className="bg-white rounded-2xl w-auto flex flex-col px-4 py-2">
                    <h1 className="lg:text-xl text-[10px] font-bold text-green-600">
                      5+
                    </h1>
                    <p className="text-[6px] md:text-xl">
                      Destination Countries
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl w-auto flex flex-col px-4 py-2">
                    <h1 className="lg:text-xl text-[10px] font-bold text-green-600">
                      5+
                    </h1>
                    <p className="text-[6px] md:text-xl">
                      Partner Universities
                    </p>
                  </div>
                </figure>
              </div>
            </div>
          </div>
          {/* cards  */}
        </section>

        {/* section third */}

        <section className="w-full ">
          <div className="flex flex-col justify-center items-center p-4 gap-4">
            <header className="flex flex-col gp-2 w-auto justify-center items-center">
              <h1 className="font-semibold text-green-600">What we do?</h1>
              <h2 className="lg:text-4xl text-center text-xl font-semibold">Comprehensive Consultancy Services</h2>
              <p>
                Expert guidance to help students choose the right destination
                and start their global education journey.
              </p>
            </header>

            <div className="grid md:grid-cols-3 grid-cols- gap-6">
              <ServicesCard />
            </div>
          </div>

          {/* section 4th */}
          <section className="bg-white lg:h-auto py-10 w-full  flex items-center justify-center relative">
            <div className="absolute bottom-0 lg:left-90  left-0 lg:block hidden">
              <img src="./gurl.png" alt="" className="md:w-auto w-40" />
            </div>
            <div className="flex flex-col gap-4 items-center text-center ">
              <h1 className="w-auto md:text-3xl text-sm font-semibold">
                Shaping Futures, Building Success Stories!
              </h1>
              <p className="md:text-xl text-sm">
                Trusted by thousands of students worldwide for their educational
                journey
              </p>
              <div className="flex lg:gap-8 ">
                <Elements />
              </div>
            </div>
          </section>

          {/* footer */}

          <Footers/>
        </section>
      </div>
    </>
  );
};

export default AboutUs;
