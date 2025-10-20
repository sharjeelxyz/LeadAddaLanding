import React from "react";
import { CircleCheckBig } from "lucide-react";

const Services = () => {
  return (
    <div className="flex flex-col w-full bg-gradient-to-t from-[#0f2b67f3] to-[#010712] items-center px-6 md:px-8 text-white h-auto overflow-hidden">
      <div className="w-full flex flex-col lg:flex-row justify-center items-center mb-6 gap-12 lg:gap-18 px-6 lg:px-20 py-16 lg:py-20">
        <div className="p-40 sm:p-48 md:p-56 lg:p-60 bg-blue-200 rounded-xl mb-10 lg:mb-0">
          PHOTO
        </div>

        <div className="flex flex-col gap-8 w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-purple-400 leading-tight">
            Medium length <br className="hidden sm:block" /> section heading{" "}
            <br className="hidden sm:block" /> goes here
          </h1>
          <p className="text-[15px] sm:text-[16px] leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
            <br className="hidden md:block" />
            Suspendisse varius enim in eros elementum tristique. Duis cursus,{" "}
            <br className="hidden md:block" />
            mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam{" "}
            <br className="hidden md:block" />
            libero vitae erat.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-8 py-10 flex flex-col md:flex-row gap-12 md:gap-28 lg:gap-40 text-[15px] sm:text-[16px]">
        <div className="w-full md:w-1/2">
          <ul className="space-y-10 sm:space-y-14 md:space-y-16 lg:space-y-20">
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
          </ul>
        </div>

        <div className="w-full md:w-1/2">
          <ul className="space-y-10 sm:space-y-14 md:space-y-16 lg:space-y-20">
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
            <li className="flex items-start gap-3">
              <CircleCheckBig className="mt-[2px] flex-shrink-0" />
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Services;
