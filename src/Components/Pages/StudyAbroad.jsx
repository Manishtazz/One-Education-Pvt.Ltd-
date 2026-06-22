import React from "react";
import { useNavigate } from "react-router-dom";
import NAV from "../NAV";
import StudyComponent from "../StudyComponent";
import { FaGlobe, FaGlobeAmericas } from "react-icons/fa";
import { RiGraduationCapFill } from "react-icons/ri";
import { IoIosTrendingUp } from "react-icons/io";
import Footers from "../Footers";

const StudyAbroad = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="absolute top-16 h-screen w-full">
        {/* section 1st */}
        <section className='relative flex flex-col justify-center lg:h-154 h-40 w-full bg-[url("./studyabroad.png")] bg-no-repeat bg-cover text-white '>
          <div className="absolute lg:left-50 left-8  flex flex-col lg:gap-10 space-y-4 lg:w-102 ">
            <div className="text-4xl flex flex-col md:gap-6 space-y-3 lg:w-auto w-60">
              <span className="space-x-1 lg:space-y-2">
                <h1 className="text-[#44b037]  conthrax-regular text-xl md:text-4xl  ">
                  Study Abroad
                </h1>
                <h2 className="md:text-xl text-[12px] font-semibold">
                  Shape your Global Future
                </h2>
              </span>

              <p className="md:text-xl text-[8px] font-light ">
                Explore world-class education opportunities in top destinations
                with expert guidance at every step.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="bg-[#44b037] md:px-4 md:py-2  md:h-auto h-5 md:w-40 md:text-xl px-2 text-[10px]  rounded-md text-white hover:bg-[#369d2c] transition duration-300">
                Apply Now
              </button>
              <button onClick={() => navigate('/free_consultant')} className="border md:px-6 md:py-2 py-0 lg:w-50 w-auto lg:h-auto h-5 rounded-md  text-white px-2 text-[10px]  md:text-xl hover:bg-[#44b037] transition duration-300">
                Free Consulting
              </button>
            </div>
          </div>
        </section>

        {/* section 2nd */}
        <section className="bg-[#f2f2f2] relative lg:py-20 py-10 w-full lg:flex lg:flex-row flex-col  justify-evenly place-items-center ">
          <div className="md:h-[480px] h-70">
            <img
              src="./studyabroad2.png"
              alt=""
              className="w-auto h-full object-cover shadow-lg"
            />
          </div>

          <div className="flex p-8 md:p-0 justify-center flex-col lg:gap-6 space-y-1 md:mt-0 mt-4   h-[400px]">
            <span className="flex flex-col items-center md:items-start">
              <h2 className="font-medium md:text-xl tex-xs text-[#44b037]">
                Expert Assistance
              </h2>
              <h1 className="font-semibold flex flex-col items-center md:items-start text-xl md:text-4xl tracking-wide">
                Why Study Abroad From <br />
                <span className="text-[#44b037]">Nepal?</span>
              </h1>
            </span>
            <p className="md:text-xl text-sm ">
              Empowering Nepali students with world-class education and
              unparalleled international career opportunities.
            </p>

            <div className="flex flex-col gap-4 text-xs md:text-xl">
              <StudyComponent />
            </div>
          </div>
        </section>

        {/* section 3rd */}

        <section className="bg-[#fdfbfb] flex flex-col gap-8 items-center justify-center py-6 md:px-0 px-6">
          <div className="text-center ">
            <h1 className="text-[#44b037] font-medium">The One Advantage</h1>
            <h2 className="lg:text-4xl font-semibold">
              Why Ambitious Students Choose Us
            </h2>
            <p className="lg:text-xl text-xs">
              Combining academic excellence with strategic global placement to
              secure your professional future.
            </p>
          </div>
          <div className="grid lg:grid-cols-4 grid-cols-2 gap-8">
            <figure className="space-y-3 rounded-xl lg:px-8 px-4 lg:py-6 py-2 lg:text-xl text-xs lg:w-70 w-40 bg-white  shadow-sm">
              <div className="bg-[#d4e7d5] rounded-full w-10 h-10  text-black/40 flex items-center justify-center">
                <FaGlobeAmericas size={25} />
              </div>
              <div>
                <h1 className="font-medium text-sm">Globe Expose</h1>
                <p className="md:text-[15px] text-[10px] ">
                  Exposure to new Cultures
                </p>
              </div>
            </figure>

            <figure className="space-y-3 rounded-xl lg:px-8 px-4 lg:py-6 py-2 lg:text-xl text-xs lg:w-70 w-40 bg-white  shadow-sm">
              <div className="bg-[#d4e7d5] rounded-full w-10 h-10  text-black/40 flex items-center justify-center">
                <RiGraduationCapFill size={25} />
              </div>
              <div>
                <h1 className="font-medium text-sm">Globe Expose</h1>
                <p className="md:text-[15px] text-[10px] ">
                  Exposure to new Cultures
                </p>
              </div>
            </figure>

            <figure className="space-y-3 rounded-xl lg:px-8 px-4 lg:py-6 py-2 lg:text-xl text-xs lg:w-70 w-40 bg-white  shadow-sm">
              <div className="bg-[#d4e7d5] rounded-full w-10 h-10   text-black/40 flex items-center justify-center">
                <IoIosTrendingUp size={25} />
              </div>
              <div>
                <h1 className="font-medium text-sm">Globe Expose</h1>
                <p className="md:text-[15px] text-[10px] ">
                  Exposure to new Cultures
                </p>
              </div>
            </figure>
            <figure className="space-y-3 rounded-xl lg:px-8 px-4 lg:py-6 py-2 lg:text-xl text-xs lg:w-70 w-40 bg-white  shadow-sm">
              <div className="bg-[#d4e7d5] rounded-full w-10 h-10  text-black/40 flex items-center justify-center">
                <FaGlobe size={25} />
              </div>
              <div>
                <h1 className="font-medium text-sm">Globe Expose</h1>
                <p className="md:text-[15px] text-[10px] ">
                  Exposure to new Cultures
                </p>
              </div>
            </figure>
          </div>
        </section>

        {/* section 4th */}

        <section className="flex flex-col justify-center items-center gap-4 p-6">
          <div className="text-center lg:w-151 w-80 ">
            <h2 className="text-[#44b037] font-medium">Featured Courses</h2>
            <h1 className="lg:text-4xl text-xl font-semibold">
              Unlock Your Potential with Our Top Programs
            </h1>
            <p className="md:text-xl text-xs">
              Don't just take the test—conquer it. Our specialized training is
              the secret weapon for students aiming for the world's best scores.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 grid-cols-1 gap-8">
            {/* card 1 */}
            <div className="flex  rounded-lg bg-gray-50 shadow-md lg:w-180 lg:h-61 h-30 overflow-hidden items-center ">
              <img
                src="./ielts.png"
                alt=""
                className="lg:w-auto h-full object-cover"
              />
              <div className="lg:px-6 lg:py-8 px-2 py-4 lg:space-y-4 space-y-1">
                <h1 className="lg:text-xl text-[14px] font-semibold">
                  ILETS Preparation
                </h1>
                <p className="lg:text-sm text-[12px] line-clamp-3">
                  IELTS is one of the world's most trusted English proficiency
                  exams for study, work, and migration. It assesses your
                  Listening, Reading, Writing, and Speaking skills.
                </p>
                <button className="bg-[#4c6fff] rounded-lg lg:px-4 px-2 py-1 lg:py-2 lg:w-1/3  lg:text-xl text-xs text-white">
                  See more
                </button>
              </div>
            </div>
            {/* card 2 */}
            <div className="flex  rounded-lg bg-gray-50 shadow-md lg:w-180  lg:h-61 h-30 overflow-hidden items-center ">
              <img
                src="./tofel.png"
                alt=""
                className="lg:w-auto h-full object-cover"
              />
              <div className="lg:px-6 lg:py-8 px-2 py-4 lg:space-y-4 space-y-1">
                <h1 className="lg:text-xl text-[10px] font-semibold">TOFEL</h1>
                <p className="lg:text-sm text-[10px]">
                  TOEFL measures your academic English skills for
                  university-level study. It tests Reading, Listening, Speaking,
                  and Writing in an internet-based format (iBT).
                </p>
                <button className="bg-[#4c6fff] rounded-lg lg:px-4 px-2 py-1 lg:py-2 lg:w-1/3  lg:text-xl text-xs text-white">
                  See more
                </button>
              </div>
            </div>
            {/* card 3 */}
            <div className="flex  rounded-lg bg-gray-50 shadow-md lg:w-180  lg:h-61 h-30 overflow-hidden items-center ">
              <img
                src="./pte.png"
                alt=""
                className="lg:w-auto h-full object-cover"
              />
              <div className="lg:px-6 lg:py-8 px-2 py-4 lg:space-y-4 space-y-1">
                <h1 className="lg:text-xl text-[10px] font-semibold">PTE</h1>
                <p className="lg:text-sm text-[8px]">
                  PTE Academic is a fully computer-based English test designed
                  for fast and accurate results. It evaluates Speaking, Writing,
                  Reading, and Listening skills through AI-based scoring.
                </p>
                <button className="bg-[#4c6fff] rounded-lg lg:px-4 px-2 py-1 lg:py-2 lg:w-1/3  lg:text-xl text-xs text-white">
                  See more
                </button>
              </div>
            </div>
            {/* card 4 */}
            <div className="flex  rounded-lg bg-gray-50 shadow-md lg:w-180  lg:h-61 h-30 overflow-hidden items-center ">
              <img
                src="./eng.png"
                alt=""
                className="lg:w-auto h-full object-cover"
              />
              <div className="lg:px-6 lg:py-8 px-2 py-4 lg:space-y-4 space-y-1">
                <h1 className="lg:text-xl text-[10px] font-semibold">
                  Duolingo English Test
                </h1>
                <p className="lg:text-sm text-[10px]">
                  The Duolingo English Test is a fast, affordable, and widely
                  accepted English proficiency exam for study abroad. Our
                  focused helps in Build Foundation
                </p>
                <button className="bg-[#4c6fff] rounded-lg lg:px-4 px-2 py-1 lg:py-2 lg:w-1/3  lg:text-xl text-xs text-white">
                  See more
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* section 5th */}

        <section className="flex flex-col justify-center items-center gap-4 p-6">
          <div className="text-center lg:w-150 w-90">
            <h1 className="conthrax-regular text-sm lgt:text-xl text-[#44b037]">
              Exprole Destinations
            </h1>
            <h2 className="lg:text-4xl text-xl font-semibold">
              Navigate Your Path to Global Excellence
            </h2>
            <p className=" text-sm lgt:text-xl">
              From historic European campuses to cutting-edge North American
              hubs, we open doors to the world’s premier study locations.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 grid-cols-2 lg:w-auto w-full lg:gap-10 gap-2">
            <img src="./statue.png" alt="statue" />
            <img src="./canada.png" alt="statue" />
            <img src="./aus.png" alt="statue" />
            <img src="./uk.png" alt="statue" />
            <img src="./euro.png" alt="statue" />
            <img src="./china.png" alt="statue" />
          </div>
        </section>

        {/* section 6th  */}

        <div className="bg-white  w-full p-6 flex flex-col gap-4 justify-center items-center">
          <div className="flex flex-col gap-6 text-center items-center lg:w-170 ">
            <h2 className="text-green-500 font-semibold">Our Achivements</h2>
            <h1 className="font-bold lg:text-6xl ">
              Moments of Student Success
            </h1>
            <p>
              Explore the journey of students who trusted us and successfully
              reached their dream destinations.
            </p>
          </div>
          <div className="grid lg:grid-cols-4 grid-cols-2 lg:w-300 w-auto gap-4">
            <img src="./manish.png" alt="statue" />
            <img src="./manish.png" alt="statue" />
            <img src="./manish.png" alt="statue" />
            <img src="./manish.png" alt="statue" />
          </div>
        </div>

        {/* section 7th */}

        <section className=" w-full px-8 ">
          <div className="bg-[#0F172A] text-white w-full rounded-4xl flex flex-col gap-10 justify-center items-center py-8 px-4">
            <div className="text-center lg:w-100 w-auto">
              <h1 className="conthrax-regular text-sm lgt:text-xl text-[#44b037]">
                The Roadmap
              </h1>
              <h2 className="lg:text-4xl text-xl font-semibold">
                Your Seamless 5-Step Success Journey
              </h2>
              <p className=" text-sm lgt:text-xl">
                Explore the journey of students who trusted us and successfully
                reached their dream destinations.
              </p>
            </div>

            <div className="grid lg:grid-cols-5 grid-cols-2 justify-between ">
              {/* card 1 */}
              <div className="flex flex-col items-center text-center w-auto p-2 gap-4">
                <div>
                  <img src="./one.png" alt="" className="lg:w-20 w-15" />
                </div>
                <div>
                  <h1 className=" font-bold">consultation</h1>
                  <p className="lg:text-xl text-sm">Initial profiling and destination planning</p>
                </div>
              </div>

              {/* card 2 */}
              <div className="flex flex-col items-center text-center w-auto p-2 gap-4">
                <div>
                  <img src="./two.png" alt="" className="lg:w-20 w-15" />
                </div>
                <div>
                  <h1 className=" font-bold">Selection</h1>
                  <p className="lg:text-xl text-sm">Finalizing universities and courses</p>
                </div>
              </div>

              {/* card 3 */}
              <div className="flex flex-col items-center text-center w-auto p-2 gap-4">
                <div>
                  <img src="./three.png" alt="" className="lg:w-20 w-15" />
                </div>
                <div>
                  <h1 className=" font-bold">Application</h1>
                  <p className="lg:text-xl text-sm">Documentation and form submission</p>
                </div>
              </div>
              {/* card 4th */}
              <div className="flex flex-col items-center text-center w-auto p-2 gap-4">
                <div>
                  <img src="./four.png" alt="" className="lg:w-20 w-15" />
                </div>
                <div>
                  <h1 className=" font-bold">Visa processsing</h1>
                  <p className="lg:text-xl text-sm">File preparation and embassy interview</p>
                </div>
              </div>


              <div className="flex flex-col items-center text-center w-auto p-2  gap-4 ">
                <div>
                  <img src="./five.png" alt="" className="lg:w-20 w-15" />
                </div>
                <div>
                  <h1 className=" font-bold">Success</h1>
                  <p className="lg:text-xl text-sm">Fly to your dream destination</p>
                </div>
              </div>
            </div>
           
          </div>
        </section>
        {/* footer */}

        <Footers />
      </div>
    </>
  );
};

export default StudyAbroad;
