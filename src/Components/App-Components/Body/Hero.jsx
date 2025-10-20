import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-row flex-wrap w-full bg-blue-800 items-center px-8 py-[38px] md:py-[50px]">
      <div className="w-full md:w-1/2 px-6 md:px-20 py-8 md:py-11 text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-white leading-tight">
          Web data to <br className="hidden sm:block" /> power your
          <br className="hidden sm:block" /> business
        </h1>

        <p className="text-white mt-6 text-[15px] md:text-[16px] max-w-[600px] mx-auto md:mx-0">
          Millions of pages? Billions of data points? No problem. We deliver the
          web data you need to power your business with intuitive apps, powerful
          APIs, and expert services.
        </p>

        <button className="border px-[22px] py-[10px] rounded-3xl bg-[#3E0E87] text-gray-100 mt-7 hover:bg-[#5A1BBE] cursor-pointer text-[16px] font-semibold uppercase">
          Get a demo
        </button>
      </div>

      <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-8 md:mt-0">
        <div className="w-[90%] md:w-[80%] h-[250px] md:h-[350px] bg-[#3E0E87] rounded-2xl shadow-lg"></div>
      </div>
    </div>
  );
};

export default Hero;
