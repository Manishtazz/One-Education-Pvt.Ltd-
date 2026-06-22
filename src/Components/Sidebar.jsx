import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaInfoCircle, FaPlane, FaServicestack } from "react-icons/fa";
import { MdContactMail } from "react-icons/md";

const Sidebar = () => {
  const navClass =
    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200";

  return (
    <div className={`w-72 h-screen bg-white shadow-xl p-5 flex flex-col justify-between rounded-2xl `}>

      {/* Top Section */}
      <div>
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-green-500 rounded-full"></div>
          <h1 className="text-xl font-bold">Greenie</h1>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col gap-2">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `${navClass} ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaHome />
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${navClass} ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaInfoCircle />
            About Us
          </NavLink>

          <NavLink
            to="/study"
            className={({ isActive }) =>
              `${navClass} ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaPlane />
            Study Abroad
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              `${navClass} ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaServicestack />
            Services
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${navClass} ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <MdContactMail />
            Contact Us
          </NavLink>

        </div>
      </div>

      {/* Bottom Button */}
      <div>
        <button className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition">
          Get Started Now
        </button>
      </div>
    </div>
  );
};

export default Sidebar;