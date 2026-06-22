import React, { useState } from "react";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import Footers from "../Footers";
import ThankYouCard from "../ThankYouCard";

const FreeConsultant = () => {
  const [isSubmit, setIsSubmit] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    qualification: "",
    subject: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      country: "",
      qualification: "",
      subject: "",
    });
  };

  const benefits = [
    "Personalized study path guidance",
    "University shortlisting & selection",
    "Scholarship & financial planning",
    "Document preparation assistance",
    "Visa consultation support",
    "Career guidance & placement help",
  ];

  const consultantInfo = [
    {
      icon: <FaPhone className="w-6 h-6" />,
      title: "Phone",
      details: ["+(977) 980000000", "+(977) 980000000"],
    },
    {
      icon: <FaEnvelope className="w-6 h-6" />,
      title: "Email",
      details: ["xyzcompany@gmail.com"],
    },
    {
      icon: <FaMapMarkerAlt className="w-6 h-6" />,
      title: "Location",
      details: ["Kathmandu, Nepal"],
    },
    {
      icon: <FaClock className="w-6 h-6" />,
      title: "Available",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM"],
    },
  ];

  return (
    <div className="w-full absolute top-16">
      <ThankYouCard isVisible={isSubmit} onClose={() => setIsSubmit(false)} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#44b037] to-[#2d8c1f] w-full lg:h-100 h-60 text-white flex items-center justify-center lg:px-50 px-4">
        <div className="flex flex-col gap-6 items-center text-center lg:w-220 w-auto">
          <h1 className="lg:text-5xl text-3xl font-bold">
            Book Your Free Consultation
          </h1>
          <p className="lg:text-xl text-sm">
            Get personalized guidance from our expert consultants to achieve
            your educational and career goals
          </p>
          <div className="flex gap-4 text-sm lg:text-base">
            <div className="flex items-center gap-2">
              <IoCheckmarkCircleSharp className="w-5 h-5" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center gap-2">
              <IoCheckmarkCircleSharp className="w-5 h-5" />
              <span>No Obligation</span>
            </div>
            <div className="flex items-center gap-2">
              <IoCheckmarkCircleSharp className="w-5 h-5" />
              <span>Expert Advice</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-[#f9fafb] py-10 lg:py-20 lg:px-50 px-4">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left Side - Form */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-3xl font-bold text-[#212d45] mb-2">
                Tell Us About Yourself
              </h2>
              <p className="text-gray-600">
                Fill out the form below and our team will contact you within 24
                hours
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-[#212d45]">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#44b037]"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-[#212d45]">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#44b037]"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-[#212d45]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#44b037]"
                />
              </div>

              {/* Country */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-[#212d45]">
                  Country of Interest *
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#44b037]"
                >
                  <option value="">Select a country</option>
                  <option value="USA">USA</option>
                  <option value="Canada">Canada</option>
                  <option value="UK">UK</option>
                  <option value="Australia">Australia</option>
                  <option value="New Zealand">New Zealand</option>
                  <option value="Europe">Europe</option>
                  <option value="China">China</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              {/* Qualification */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-[#212d45]">
                  Current Qualification *
                </label>
                <select
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#44b037]"
                >
                  <option value="">Select qualification</option>
                  <option value="High School">High School</option>
                  <option value="Bachelor">Bachelor</option>
                  <option value="Master">Master</option>
                  <option value="PhD">PhD</option>
                  <option value="Working Professional">Working Professional</option>
                </select>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-[#212d45]">
                  Preferred Subject/Stream
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g., Computer Science, Business, Medicine"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#44b037]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-[#44b037] text-white py-3 rounded-lg font-semibold text-lg hover:bg-[#369d2c] transition duration-300 mt-4"
              >
                Book Your Free Consultation
              </button>
            </form>
          </div>

          {/* Right Side - Benefits & Info */}
          <div className="flex flex-col gap-8">
            {/* Benefits */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#212d45] mb-6">
                What You'll Get
              </h3>
              <div className="flex flex-col gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <IoCheckmarkCircleSharp className="w-6 h-6 text-[#44b037] flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-[#e6f1f4] p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-[#212d45] mb-6">
                Get In Touch
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {consultantInfo.map((info, index) => (
                  <div key={index} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[#44b037]">
                      {info.icon}
                      <span className="font-semibold">{info.title}</span>
                    </div>
                    <div className="text-sm text-gray-700">
                      {info.details.map((detail, idx) => (
                        <p key={idx}>{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="bg-gradient-to-br from-[#44b037] to-[#2d8c1f] text-white p-8 rounded-xl">
              <p className="text-sm italic mb-4">
                "The consultation I had was incredibly helpful. The team
                understood my goals perfectly and provided a clear roadmap for
                my study abroad journey."
              </p>
              <div>
                <p className="font-semibold">Priya Sharma</p>
                <p className="text-xs text-green-100">Student | Canada</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#212d45] text-white w-full py-16 lg:px-50 px-4 text-center">
        <div className="flex flex-col gap-6 items-center">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Still Have Questions?
          </h2>
          <p className="text-lg max-w-2xl">
            Our expert team is ready to help. Schedule your free consultation
            today and take the first step towards your dream education.
          </p>
          <a href="tel:+977980000000" className="bg-[#44b037] px-8 py-3 rounded-lg font-semibold hover:bg-[#369d2c] transition duration-300">
            Call Us Now
          </a>
        </div>
      </section>

      <Footers />
    </div>
  );
};

export default FreeConsultant;
