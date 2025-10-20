import React from "react";
import { Box, Star } from "lucide-react";

const Testimonial = () => {
  return (
    <div className="w-full bg-[#09154e] flex flex-col-reverse lg:flex-row justify-center items-start text-white py-20 px-4 md:px-10 lg:px-20 gap-10 md:gap-16 xl:gap-24 xl:px-40 xl:py-30">
      <div className="w-full lg:w-1/2 flex justify-center">
        <div className="bg-white p-8 md:p-12 lg:px-18 lg:py-16 lg:w-[560px] rounded-lg shadow-lg flex flex-col gap-4 md:gap-6 lg:gap-8 text-black">
          <div className="flex gap-1 md:gap-2 lg:gap-2 ">
            <Star className="text-yellow-400 h-6 w-6" />
            <Star className="text-yellow-400 h-6 w-6" />
            <Star className="text-yellow-400 h-6 w-6" />
            <Star className="text-yellow-400 h-6 w-6" />
            <Star className="text-yellow-400 h-6 w-6" />
          </div>
          <p className="text-lg sm:text-xl md:text-2xl">
            "This App is great ...Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sapiente facilis quas voluptatem totam iste Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Libero, eius?
            Minima doloremque maxime iusto dignissimos enim sed."
          </p>
          <p>
            <span className="font-bold">Sharjeel</span>, CEO of Company Inc.
          </p>
        </div>
      </div>

      <div className="space-y-8 md:space-y-12 w-full lg:w-1/2">
        <div className="flex gap-4">
          <span className="mt-2">
            <Box className="text-[#af80f5] h-8 w-8" />
          </span>
          <span>
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-[33px] font-bold text-[#af80f5]">
              Short heading here
            </h1>
            <p className="font-medium mt-2 md:mt-4 lg:mt-5 text-gray-200">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              laudantium omnis eligendi voluptas distinctio.
            </p>
          </span>
        </div>
        <div className="flex gap-4">
          <span className="mt-2">
            <Box className="text-[#af80f5] h-8 w-8" />
          </span>
          <span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold lg:text-[33px] text-[#af80f5]">
              Short heading here
            </h1>
            <p className="font-medium mt-2 md:mt-4 lg:mt-5 text-gray-200">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              laudantium omnis eligendi voluptas distinctio.
            </p>
          </span>
        </div>
        <div className="flex gap-4">
          <span className="mt-2">
            <Box className="text-[#af80f5] h-8 w-8" />
          </span>
          <span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold lg:text-[33px] text-[#af80f5]">
              Short heading here
            </h1>
            <p className="font-medium mt-2 md:mt-4 lg:mt-5 text-gray-200">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              laudantium omnis eligendi voluptas distinctio.
            </p>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
