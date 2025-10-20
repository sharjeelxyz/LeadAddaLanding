import React from "react";
import { Youtube, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <div className="w-screen bg-gradient-to-t from-[#01040af3] to-[#0f2b67f3] text-white pt-20 pb-10">
      <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between py-10 px-6 sm:px-10 md:px-14 lg:px-20 gap-8 border-b border-gray-700">
        <div className="text-center lg:text-left space-y-2">
          <h1 className="text-2xl font-semibold text-[#d2b8fc]">
            Join our newsletter
          </h1>
          <p className="text-[16px] sm:text-[18px] text-gray-200">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="py-2 px-4 w-full sm:w-[320px] rounded-full border-none outline-none bg-gray-900 text-white"
          />
          <button className="bg-[#1f2796e4] hover:opacity-90 text-white border font-bold py-[10px] px-6 rounded-full uppercase">
            Submit
          </button>
        </div>
      </div>

      <div className="w-full text-gray-100 py-14 px-6 sm:px-10 md:px-16 lg:px-20 border-b border-gray-700">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center sm:text-left">
          <div>
            <h3 className="font-semibold text-lg mb-4 text-purple-400">
              Solutions
            </h3>
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium">
              <li>eCommerce</li>
              <li>Digital Shelf</li>
              <li>Analytics Providers</li>
              <li>Brands</li>
              <li>Retailers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-purple-400">
              Data Categories
            </h3>
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium">
              <li>Consumer Goods & Online Retail</li>
              <li>Travel & Hospitality</li>
              <li>Events & Tickets</li>
              <li>Marketplaces</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-purple-400">
              Data Types
            </h3>
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium">
              <li>Product Details</li>
              <li>Product Rankings</li>
              <li>Reviews</li>
              <li>Product Q&amp;A</li>
              <li>Availability</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-purple-400">
              About Us
            </h3>
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium">
              <li>Who We Are</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-purple-400">
              Resources
            </h3>
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium">
              <li>Blogs</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-6 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="text-center md:text-left">
          <p className="text-[14px] sm:text-[15px]">
            &copy; {new Date().getFullYear()} Lead Management. All rights
            reserved.
          </p>
          <ul className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 text-[13px] sm:text-[14px] mt-2 underline text-gray-100">
            <li>Acceptable Use</li>
            <li>Data Processing</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Security Findings</li>
          </ul>
        </div>

        <div className="flex gap-6">
          <span className="cursor-pointer">
            <Twitter className="w-5 h-5" />
          </span>
          <span className="cursor-pointer">
            <Linkedin className="w-5 h-5" />
          </span>
          <span className="cursor-pointer">
            <Youtube className="w-5 h-5" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
