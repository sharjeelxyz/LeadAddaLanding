import React from "react";

const SectionFour = () => {
  return (
    <div className="flex flex-col w-screen bg-gradient-to-t from-[#0f2b67f3] to-[#010712] px-6 sm:px-10 md:px-16 text-white h-auto text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-purple-300 mt-16 mb-10">
        Your are in a great company.
      </h1>

      <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16 md:gap-20 text-2xl sm:text-3xl font-semibold mb-10">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
      </div>

      <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-purple-400 font-bold mt-12 mx-auto max-w-[90%] md:max-w-[80%] lg:max-w-[60%] leading-tight">
        See what you can <br />
        accomplish with the <br /> leading enterprise data <br />
        extraction provider.
      </p>

      <p className="my-8 text-[16px] sm:text-[18px] text-gray-200">
        Sign up today for a free consultation with one of our data experts.
      </p>

      <button className="mt-4 mb-20 cursor-pointer">
        <span className="bg-[#1f2796e4] hover:opacity-90 text-white border font-bold py-[13px] sm:py-[15px] px-6 sm:px-8 rounded-full uppercase">
          Get a Demo
        </span>
      </button>
    </div>
  );
};

export default SectionFour;
