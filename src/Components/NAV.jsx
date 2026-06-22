import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosMenu, IoMdClose } from "react-icons/io";


const NAV = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Study Abroad", path: "/study_abroad" },
    { name: "Services", path: "/services" },
    { name: "Contact Us", path: "/contact_us" },
   
  ];

  return (
    <>
      <nav
      
        className={`w-full flex justify-center bg-white top-0 left-0 z-50 shadow-sm lg:px-40 py-4 px-4 fixed`}
      >
        <div className="flex min-w-full gap-30 items-center justify-between bg-white sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <img src="/Logo.png" alt="Logo" className="h-8 object-contain" />
          </div>

          {/* Desktop Navigation */}
          <div className="md:flex hidden flex-nowrap gap-10">
            <div className="flex items-center gap-10">
              {navLinks.map((link) => (
                <div key={link.path} className="text-center">
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive
                        ? "slide-underline  text-black"
                        : "slide-underline text-gray-800 hover:text-black"
                    }
                  >
                    {link.name}

                  
                  </NavLink>
                </div>
              ))}
            </div>

            <div className="flex md:w-40 items-center">
              <a
                href="/admission"
                className="rounded-full bg-[#374869] px-5 py-2.5 text-sm text-[#20FF08] transition hover:bg-slate-800"
              >
                Get started
              </a>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden visible mr-2 focus:outline-none"
          >
            {isOpen ? <IoMdClose size={25} /> : <IoIosMenu size={25} />}
          </button>
        </div>
      </nav>

      {/* Sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-sm  shadow-lg bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 delay-100 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Logo at Top */}
        <div className="flex items-center justify-between p-6 border-b">
          <button
            onClick={() => setIsOpen(false)}
            className="focus:outline-none"
          >
            <IoMdClose size={25} />
          </button>
        </div>

        {/* Navigation Links in Middle */}
        <div className="flex-1 flex flex-col justify-center px-6 py-8 space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-3 rounded-lg bg-[#374869] text-[#20FF08] font-semibold transition"
                  : "block px-4 py-3 rounded-lg text-gray-800 hover:bg-gray-100 transition"
              }
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Get Started Button at Bottom */}
        <div className="p-6 border-t">
          <a
            href="/admission"
            className="block w-full text-center rounded-full bg-[#374869] px-5 py-2.5 text-sm text-[#20FF08] font-semibold transition hover:bg-slate-800"
            onClick={() => setIsOpen(false)}
          >
            Get started
          </a>
        </div>
      </div>
    </>
  );
};

export default NAV;
