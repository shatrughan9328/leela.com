
import React from "react";

import Curated1 from "../assets/curated1.png";
import Curated2 from "../assets/curated2.png";
import Curated3 from "../assets/curated3.png";
import Curated4 from "../assets/curated4.png";
import divider from "../assets/divider-img.svg";

const Curatedoffers = () => {
  return (
    <div className="w-full py-16 px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-serif text-black">
          Curated Offers
        </h1>

        <img
          src={divider}
          alt=""
          className="mx-auto mt-4"
        />
      </div>

      {/* Carousel Section */}
      <div
        id="curated-carousel"
        className="relative w-full"
        data-carousel="slide"
      >

        {/* Carousel Wrapper */}
        <div className="relative h-[250px] md:h-[500px] overflow-hidden">

          {/* Slide 1 */}
          <div
            className="hidden duration-700 ease-in-out"
            data-carousel-item
          >
            <div className="flex gap-5 h-full">

              <div className="w-1/2 min-w-0">
                <img
                  src={Curated1}
                  alt="Curated Offer 1"
                  className="w-full h-[400px] object-cover"
                />
              </div>

              <div className="w-1/2 min-w-0">
                <img
                  src={Curated2}
                  alt="Curated Offer 2"
                  className="w-full h-[400px] object-cover"
                />
              </div>

            </div>
          </div>

          {/* Slide 2 */}
          <div
            className="hidden duration-700 ease-in-out"
            data-carousel-item
          >
            <div className="flex gap-5 h-full">

              <div className="w-1/2 min-w-0">
                <img
                  src={Curated2}
                  alt="Curated Offer 2"
                  className="w-full h-[400px] object-cover"
                />
              </div>

              <div className="w-1/2 min-w-0">
                <img
                  src={Curated3}
                  alt="Curated Offer 3"
                  className="w-full h-[400px] object-cover"
                />
              </div>

            </div>
          </div>

          {/* Slide 3 */}
          <div
            className="hidden duration-700 ease-in-out"
            data-carousel-item
          >
            <div className="flex gap-5 h-full">

              <div className="w-1/2 min-w-0">
                <img
                  src={Curated3}
                  alt="Curated Offer 3"
                  className="w-full h-[400px] object-cover"
                />
              </div>

              <div className="w-1/2 min-w-0">
                <img
                  src={Curated4}
                  alt="Curated Offer 4"
                  className="w-full h-[400px] object-cover"
                />
              </div>

            </div>
          </div>

        </div>

        {/* Previous Button */}
        <button
          type="button"
          data-carousel-prev
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-white/80 hover:bg-white text-black w-11 h-11 rounded-full shadow-md flex items-center justify-center"
        >
          ❮
        </button>

        {/* Next Button */}
        <button
          type="button"
          data-carousel-next
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-white/80 hover:bg-white text-black w-11 h-11 rounded-full shadow-md flex items-center justify-center"
        >
          ❯
        </button>

      </div>

    </div>
  );
};

export default Curatedoffers;
