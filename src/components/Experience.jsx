import React from "react";

import experience1 from "../assets/experience1.png";
import experience2 from "../assets/experience2.png";
import experience3 from "../assets/experience3.png";
import experience4 from "../assets/experience4.png";
import experience5 from "../assets/experience5.png";
import divider from "../assets/divider-img.svg";

const Experience = () => {
  return (
    <div className="w-full  bg-[#fdfcf6] mt-20">

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-serif text-[#555]">
          Experiences At The Leela
        </h1>

        <img src={divider} alt="" className="mx-auto mt-4 w-64" />
      </div>

      {/* Carousel */}
      <div
        id="experience-carousel"
        className="relative w-full px-6 md:px-10"
        data-carousel="slide"
      >

        <div className="relative h-[430px] overflow-hidden">

          {/* Slide 1 */}
          <div className="duration-700 ease-in-out" data-carousel-item="active">
            <div className="flex gap-3 h-[400px]">

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience1}
                  alt="Experience 1"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    EXPERIENCE
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience2}
                  alt="Experience 2"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    WELLNESS
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 2 */}
          <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <div className="flex gap-3 h-[400px]">

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience2}
                  alt="Experience 2"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    WELLNESS
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience3}
                  alt="Experience 3"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    DINING
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 3 */}
          <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <div className="flex gap-3 h-[400px]">

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience3}
                  alt="Experience 3"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    DINING
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience4}
                  alt="Experience 4"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    LUXURY
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 4 */}
          <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <div className="flex gap-3 h-[400px]">

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience4}
                  alt="Experience 4"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    LUXURY
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full">
                <img
                  src={experience5}
                  alt="Experience 5"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-7 py-4 min-w-32 text-center shadow-sm">
                  <p className="text-xs tracking-[3px] font-serif text-black">
                    EXCLUSIVE
                  </p>
                  <p className="text-[10px] tracking-widest text-gray-500 mt-1">
                    BY THE LEELA
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Previous Button */}
        <button
          type="button"
          data-carousel-prev
          className="absolute left-0 top-[46%] -translate-y-1/2 z-30 bg-white border border-gray-300 text-gray-600 w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100"
        >
          ❮
        </button>

        {/* Next Button */}
        <button
          type="button"
          data-carousel-next
          className="absolute right-0 top-[46%] -translate-y-1/2 z-30 bg-white border border-gray-300 text-gray-600 w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100"
        >
          ❯
        </button>

      </div>
    </div>
  );
};

export default Experience;