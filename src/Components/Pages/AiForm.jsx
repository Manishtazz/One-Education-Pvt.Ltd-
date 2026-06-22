import React from "react";
import NAV from "../NAV";
import { FaArrowRight } from "react-icons/fa6";
import { IoCallOutline } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import { MdAddLocationAlt } from "react-icons/md";

const AdmissionForms = () => {
  return (
    <div>
      <NAV />

      {/* HERO SECTION */}
      <section className="mt-16">
        <div className='bg-[url("./Frame.png")] bg-cover bg-center h-[150px] sm:h-[220px] md:h-[300px] lg:h-[400px] flex items-center justify-center text-center'>
          <div className="text-white px-4">
            <h1 className="font-bold text-xl sm:text-3xl md:text-4xl lg:text-5xl">
              Admission Form
            </h1>
            <p className="text-xs sm:text-sm md:text-lg">
              Start your study abroad journey today..
            </p>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="w-full flex flex-col items-center gap-8 py-10 bg-white">
        
        {/* HEADER */}
        <div className="text-center max-w-xl px-4">
          <h1 className="text-[#44B038]">Direct inquiry</h1>
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold">
            Start Your Application Process Today
          </h1>
          <p className="text-sm">
            Submit your details below and our senior consultants will provide a
            personalized roadmap for your journey.
          </p>
        </div>

        {/* PERSONAL DETAILS */}
        <form className="w-[95%] max-w-4xl bg-[#EDEDED] rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
          <h2 className="text-sm sm:text-lg font-semibold">Personal Details</h2>

          <div className="flex flex-col sm:flex-row gap-4">
            <input type="text" placeholder="First Name" className="w-full p-2 rounded-md"/>
            <input type="text" placeholder="Last Name" className="w-full p-2 rounded-md"/>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <input type="email" placeholder="Email" className="w-full p-2 rounded-md"/>
            <input type="text" placeholder="Phone Number" className="w-full p-2 rounded-md"/>
          </div>
        </form>

        {/* EDUCATION */}
        <form className="w-[95%] max-w-4xl bg-[#EDEDED] rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
          <h2 className="text-sm sm:text-lg font-semibold">Educational Background</h2>

          <input type="text" placeholder="Highest Qualification" className="w-full p-2 rounded-md"/>

          <p className="text-sm font-medium">Preferred Country</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {["USA", "UK", "Canada", "Australia"].map((c) => (
              <label key={c} className="flex gap-2 bg-white p-2 rounded-md">
                <input type="checkbox" />
                {c}
              </label>
            ))}
          </div>

          <textarea
            placeholder="Additional info..."
            className="w-full p-2 rounded-md h-24"
          ></textarea>
        </form>

        {/* SUBMIT */}
        <div className="text-center">
          <button className="bg-[#44AF38] px-6 py-3 rounded-md text-white hover:bg-green-600">
            Submit
          </button>
          <p className="text-xs mt-2 px-4">
            By submitting you agree to our terms & privacy policy
          </p>
        </div>

        {/* CTA */}
        <div className="w-full bg-[#e6f3e8] py-10 text-center flex flex-col gap-4 items-center px-4">
          <h1 className="font-semibold text-lg sm:text-2xl">
            Ready to start your journey?
          </h1>
          <p className="text-sm sm:text-lg">
            Book a free consultation with our expert counsellors
          </p>
          <button className="bg-[#212D45] px-6 py-3 rounded-xl text-white flex items-center gap-2">
            Get Started <FaArrowRight />
          </button>
        </div>

        {/* FOOTER */}
        <footer className="w-full bg-[#212d45] text-white px-6 py-10 flex flex-col lg:flex-row gap-10">
          
          {/* LEFT */}
          <div className="flex flex-col gap-4 max-w-sm">
            <img src="./Logo2.png" alt="logo" className="w-32"/>
            <h1>Your journey begins with the right guidance.</h1>
          </div>

          {/* LINKS */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-10">
            
            <div>
              <h1 className="font-bold text-[#44b037]">Quick Links</h1>
              <ul>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h1 className="font-bold text-[#44b037]">Services</h1>
              <ul>
                <li>Career Guidance</li>
                <li>Consultation</li>
                <li>Study Abroad</li>
              </ul>
            </div>

            <div>
              <h1 className="font-bold text-[#44b037]">Contact</h1>
              <div className="flex items-center gap-2"><IoCallOutline /> 980000000</div>
              <div className="flex items-center gap-2"><IoIosMail /> xyz@gmail.com</div>
              <div className="flex items-center gap-2"><MdAddLocationAlt /> Nepal</div>
            </div>

          </div>
        </footer>

        {/* BOTTOM */}
        <div className="w-full bg-[#091938] text-white text-center py-4 flex flex-col sm:flex-row justify-between items-center px-6">
          <div className="flex gap-3 text-sm">
            <span>Privacy Policy</span>
            <span>|</span>
            <span>Terms</span>
          </div>
          <p className="text-xs">2026 One Education</p>
        </div>

      </section>
    </div>
  );
};

export default AdmissionForms;