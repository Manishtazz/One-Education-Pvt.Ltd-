import React from "react";
import { useNavigate } from "react-router-dom";
import Footers from "../Footers";

const Home = () => {
  const navigate = useNavigate();
 

  return (
    <section className="h-screen w-full ">
      <div className='bg-[url("./topbg.png")] bg-cover lg:h-150 h-50 mt-15 flex justify-center items-center text-white'>
        <div className="lg:h-69 lg:w-239  h-40 w-80  flex flex-col lg:gap-10 space-y-2 ">
          <h1 className="lg:text-8xl text-2xl capitalize text-shadow-xl">
            professional guidance for smarter decisions{" "}
          </h1>
          <p className="text-[12px] lg:text-xl ">
            Helping you define clear goals, identify opportunities, and build
            actionable strategies.
          </p>
          <div className="space-x-4">
            <button onClick={() => navigate('/free_consultant')} className="bg-[#45af38] rounded-xl lg:px-4 lg:py-2 px-2 py-2 text-[10px] lg:text-xl hover:bg-[#369d2c] transition duration-300">
              <p>Book a free consultation</p>
            </button>
            <button onClick={() => navigate('/free_consultant')} className="border border-green-500 hover:bg-[#45af38] rounded-xl lg:px-4 lg:py-2 px-2 py-2 text-[10px] lg:text-xl transition duration-300">
              <p>Talk to an Expert</p>
            </button>
          </div>
        </div>
      </div>

      {/* second div */}

    <div className="bg-[#ebf7eb] w-full px-6 py-10 lg:px-50 lg:py-20">
  <div className="flex flex-col lg:flex-row lg:gap-20 gap-8 w-full h-full">

    {/* Image */}
    <div className="flex justify-center lg:justify-start">
      <img
        src="./company.png"
        alt=""
        className="h-48 w-48 object-contain lg:h-auto lg:w-auto"
      />
    </div>

    {/* Text content */}
    <div className="flex flex-col gap-6 lg:gap-10 lg:w-[750px] w-full">
      <div className="space-y-4 lg:space-y-5">
        <h1 className="text-2xl lg:text-5xl font-semibold leading-tight">
          Bridging Ambition with Global Achievement
        </h1>
        <p className="text-sm lg:text-2xl text-pretty leading-relaxed">
          We provide comprehensive educational guidance and personalized
          consultation to help students and professionals make informed
          academic and career decisions. Our approach begins with
          understanding individual goals, strengths, and aspirations,
          allowing us to offer expert insights tailored to each person's
          unique needs. From exploring the right study options to planning
          future career pathways, we support every step of the journey
          with clarity, care, and confidence, ensuring informed choices
          that lead to long-term success and growth.
        </p>
      </div>

      {/* Feature badges */}
      <div className="flex flex-row gap-4 lg:gap-5">
        <figure className="flex items-start gap-2">
          <img src="./right.png" alt="" className="w-5 h-5 mt-0.5 shrink-0" />
          <div className="flex flex-col">
            <h2 className="text-xs lg:text-xl font-semibold">Certified Experts</h2>
            <p className="text-xs lg:text-base text-gray-600">Industry recognized mentors</p>
          </div>
        </figure>
        <figure className="flex items-start gap-2">
          <img src="./globe.png" alt="" className="w-5 h-5 mt-0.5 shrink-0" />
          <div className="flex flex-col">
            <h2 className="text-xs lg:text-xl font-semibold">Global Partners</h2>
            <p className="text-xs lg:text-base text-gray-600">Top university networks</p>
          </div>
        </figure>
      </div>
    </div>

  </div>
</div>

      {/* third div */}
      <div className="bg-white w-full lg:h-150  flex justify-center items-center">
        <div className="lg:flex lg:flex-row flex-col items-center justify-center lg:gap-35 space-y-2 w-full h-full  py-10">
         
          <div className="flex flex-col  lg:gap-10  space-y-4 lg:w-[640px] lg:h-[500px] h-90 ml-5 lg:ml-0">
            <div className="  space-y-10">
              <h1 className="lg:text-5xl text-2xl font-semibold ">
               Trusted guidance. Real results. Global education made simple.
              </h1>
              <p className="text-[14px] lg:text-xl ">
                We offers personalized attention to the student's admission applications, ensuring the submission of an error-free and well-represented application. 
              </p>
              <p className="text-[14px] lg:text-xl">
              The Letter of Recommendation (LOR) and Statement of Purpose (SOP) play a significant role in the admission process. The SOP writing experts at Canam Consultants Ltd take every effort to understand every case to prepare and polish the statement of purpose.              </p>
            </div>
            <div className="flex flex-col gap-2 text-[5px] lg:text-xl">
             <h1 className="font-semibold">Admission Guidance</h1>
             <h1 className="font-semibold">Next : <span className="text-green-500 font-bold">Scholarship Guidance</span></h1>
            </div>
          </div>

          <div className="flex items-center justify-center h-80 lg:h-auto">
          <img
            src="./rightside.png"
            alt=""
            className="lg:w-[783px] lg:h-[522px] w-80 h-60  "
          />
          </div>

        </div>
      </div>

      {/* fourth section */}
      <div className="bg-white  w-full pt-10 md:pt-30 flex flex-col gap-4 justify-center items-center ">
        <div className="flex flex-col gap-6 text-center items-center lg:w-170 ">
          <h2 className="text-green-500 font-semibold">Popular Destinations</h2>
          <h1 className="font-bold lg:text-5xl ">Meet the experts behind your smile</h1>
          <p>Discover top study destinations offering world-class education, diverse cultures, and global career opportunities.</p>
        </div>
        <div className="grid lg:grid-cols-3 grid-cols-2 lg:w-auto w-90 lg:gap-10 gap-2">
          <img src="./statue.png" alt="statue" />
          <img src="./canada.png" alt="statue" />
          <img src="./aus.png" alt="statue" />
          <img src="./uk.png" alt="statue" />
          <img src="./euro.png" alt="statue" />
          <img src="./china.png" alt="statue" />
        </div>
      </div>

      {/* fifth section */}
      <div className="bg-white  w-full md:pt-30 pt-10 flex flex-col gap-4 justify-center items-center">
        <div className="flex flex-col gap-6 text-center items-center lg:w-170  px-4">
          <h2 className="text-green-500 font-semibold">Our Experts</h2>
          <h1 className="font-bold lg:text-5xl ">Meet Our Professional Consultants</h1>
          <p>Our experienced team is dedicated to guiding you through every step of your study abroad journey.</p>
        </div>
        <div className="grid lg:grid-cols-5 grid-cols-2 lg:w-300 w-80  gap-6">
          <img src="./card1.png" alt="statue" />
          <img src="./card2.png" alt="statue" />
          <img src="./card3.png" alt="statue" />
          <img src="./card4.png" alt="statue" />
          <img src="./card5.png" alt="statue" />
          
        </div>
      </div>
      {/* sixth section */}
      <div className="bg-white  w-full p-30 flex flex-col gap-4 justify-center items-center">
        <div className="flex flex-col gap-6 text-center items-center lg:w-170 ">
          <h2 className="text-green-500 font-semibold">Our Achivements</h2>
          <h1 className="font-bold lg:text-5xl ">Moments of Student Success</h1>
          <p>Explore the journey of students who trusted us and successfully reached their dream destinations.</p>
        </div>
        <div className="grid lg:grid-cols-4 grid-cols-2 lg:w-300 w-80  gap-6">
          <img src="./manish.png" alt="statue" />
          <img src="./manish.png" alt="statue" />
          <img src="./manish.png" alt="statue" />
          <img src="./manish.png" alt="statue" />
         
          
        </div>
      </div>

      {/* footer section */}

      <Footers/>
    </section>
  );
};

export default Home;
