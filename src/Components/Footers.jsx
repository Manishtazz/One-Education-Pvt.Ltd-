import React from "react";
import { useNavigate } from "react-router-dom";
import { IoCallOutline } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import { MdAddLocationAlt } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
const Footers = () => {
  const navigate = useNavigate();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us ", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact Us", path: "/contact_us" },
    { name: "Free Consultant", path: "/free_consultant" },
  ];
  return (
    <div className="w-full  ">
      <footer className="">
        <div className="bg-[#e6f3e8] lg:h-80 h-40 text-center capitalize w-full py-20 flex flex-col gap-4 justify-center items-center ">
          <h1 className="font-semibold lg:text-2xl text-sm">
            ready to start your journey
          </h1>
          <p className="lg:text-xl text-[12px]">
            Book a free consultation with our expert counsellors today
          </p>
          <button onClick={() => navigate('/free_consultant')} className="bg-[#212D45] lg:w-50 w-40 px-2 py-4 rounded-xl flex items-center justify-center gap-2 text-white hover:bg-[#1a1f2e] transition duration-300">
            {" "}
            <h1 className="flex gap-2 items-center text-[12px] lg:text-xl">
              Get Started Now{" "}
              <span>
                <FaArrowRight />
              </span>
            </h1>
          </button>
        </div>
      </footer>
      <footer className="lg:h-80 h-190  flex justify-center items-center text-white bg-[#212d45] w-full px-10 py-8  ">
        <div className="lg:flex lg:flex-row flex-col justify-center items-center lg:gap-80  space-y-5 lg:h-full h-full lg:text-sm text-[20px]">
          <div className="lg:flex flex-col ">
            <div className="flex flex-col items-center lg:gap-10 gap-5 w-full">
              <figure>
                <img src="./Logo2.png" alt="logo" />
              </figure>

              <h1 className="lg:text-3xl text-[14px]">
                Your journey begins with the right guidance.{" "}
              </h1>
              <figure className="flex gap-2 ">
                <img src="./FB.png" alt="" />
                <img src="./Insta.png" alt="" />
                <img src="./TT.png" alt="" />
              </figure>
            </div>
          </div>

          <div className="lg:flex lg:flex-row flex-col  lg:gap-30 space-y-5">
            <nav className="flex flex-col gap-2 justify-center items-center lg:items-start list-none ">
              <h1 className="lg:text-4xl text-xl text-center w-50 font-bold text-[#44b037]">
                Quick Links
              </h1>
              {navLinks.map((link) => (
                <div key={link.path} className="text-center">
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive
                        ? "slide-underline"
                        : "slide-underline hover:text-green-500"
                    }
                  >
                    {link.name}
                  </NavLink>
                </div>
              ))}
            </nav>
            <div className="flex flex-col lg:gap-4 space-y-2 w-full lg:items-start items-center list-none">
              <h1 className="text-2xl font-bold text-[#44b037]">
                Our Services
              </h1>
              <li>Career Guidance</li>
              <li>Educational Consultation</li>
              <li>Study Abroad Support</li>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-3 ">
              <h1 className="lg:text-2xl  font-bold text-[#44b037]">
                Get In Touch
              </h1>
              <div className="flex items-center lg:text-xl text-sm  gap-4">
                <IoCallOutline />
                <div>
                  <h1>+(977) 980000000</h1>
                  <h1>+(977) 980000000</h1>
                </div>
              </div>
              <div className="flex gap-2 lg:text-xl text-sm items-center">
                <IoIosMail />
                <h1>xyzcompany@gmail.com</h1>
              </div>

              <div className="flex gap-2 lg:text-xl text-sm items-center">
                <MdAddLocationAlt />
                <h1>Biratnagar, Morang Nepal</h1>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <footer className="bg-[#091938] flex flex-col gap-2 h-20 w-full text-white text-center justify-center items-center">
        <div className=" flex justify-around  w-full lg:px-80 px-5 lg:text-xl   ">
          <div className="flex gap-4 items-center">
            <h1>Privacy policy</h1>
            <hr className="w-1 h-5 bg-gray-200" />
            <h1>Terms and Conditions</h1>
          </div>
          <span className="hidden md:block">
            2026 One Education. All Rights Reserved.
          </span>
        </div>

        <h1 className="text-[10px] lg:hidden">
          2026 One Education. All Rights Reserved.
        </h1>
      </footer>
    </div>
  );
};

export default Footers;
