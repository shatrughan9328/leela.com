
import React from "react";

import Curated1 from "../assets/curated1.png";
import Curated2 from "../assets/curated2.png";
import Curated3 from "../assets/curated3.png";
import Curated4 from "../assets/curated4.png";
import divider from "../assets/divider-img.svg";

const Curatedoffers = () => {
  return (
    <div className="w-full bg-[#faf9f5] px-6 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="font-serif text-4xl font-normal tracking-wide text-[#292929] md:text-5xl">
          Curated Offers
        </h1>
        <img src={divider} alt="" className="mx-auto mt-4" />
        <p className="mt-4 font-sans text-sm tracking-[2px] text-[#777]">
          EXCLUSIVE OFFERS & UNFORGETTABLE EXPERIENCES
        </p>
      </div>

      {/* Carousel */}
      <div
        id="curated-carousel"
        className="relative w-full"
        data-carousel="slide"
      >
        <div className="relative h-[400px] overflow-hidden">

          {/* Slide 1 */}
          <div className="hidden h-full duration-700 ease-in-out" data-carousel-item>
            <div className="flex h-full gap-5">

              <div className="relative h-full min-w-0 flex-1 overflow-hidden">
                <img src={Curated1} alt="Curated Offer 1"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105" />

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 to-transparent p-6 text-white">
                  <h2 className="font-serif text-3xl font-normal tracking-wide">
                    Exclusive Experiences
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-6 tracking-wide">
                    Discover exceptional luxury and unforgettable moments.
                  </p>
                  <a href="#" className="mt-4 inline-block border border-white/80 px-6 py-2 font-sans text-xs tracking-[2px] transition duration-300 hover:bg-white hover:text-black">
                    EXPLORE MORE
                  </a>
                </div>
              </div>

              <div className="relative h-full min-w-0 flex-1 overflow-hidden">
                <img src={Curated2} alt="Curated Offer 2"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105" />

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 to-transparent p-6 text-white">
                  <h2 className="font-serif text-3xl font-normal tracking-wide">
                    Memorable Getaways
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-6 tracking-wide">
                    Create beautiful memories with our special offers.
                  </p>
                  <a href="#" className="mt-4 inline-block border border-white/80 px-6 py-2 font-sans text-xs tracking-[2px] transition duration-300 hover:bg-white hover:text-black">
                    EXPLORE MORE
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 2 */}
          <div className="hidden h-full duration-700 ease-in-out" data-carousel-item>
            <div className="flex h-full gap-5">

              <div className="relative h-full min-w-0 flex-1 overflow-hidden">
                <img src={Curated2} alt="Curated Offer 2"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105" />

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 to-transparent p-6 text-white">
                  <h2 className="font-serif text-3xl font-normal tracking-wide">
                    Memorable Getaways
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-6 tracking-wide">
                    Create beautiful memories with our special offers.
                  </p>
                  <a href="#" className="mt-4 inline-block border border-white/80 px-6 py-2 font-sans text-xs tracking-[2px] transition duration-300 hover:bg-white hover:text-black">
                    EXPLORE MORE
                  </a>
                </div>
              </div>

              <div className="relative h-full min-w-0 flex-1 overflow-hidden">
                <img src={Curated3} alt="Curated Offer 3"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105" />

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 to-transparent p-6 text-white">
                  <h2 className="font-serif text-3xl font-normal tracking-wide">
                    Luxury Retreats
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-6 tracking-wide">
                    Experience comfort in extraordinary destinations.
                  </p>
                  <a href="#" className="mt-4 inline-block border border-white/80 px-6 py-2 font-sans text-xs tracking-[2px] transition duration-300 hover:bg-white hover:text-black">
                    EXPLORE MORE
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 3 */}
          <div className="hidden h-full duration-700 ease-in-out" data-carousel-item>
            <div className="flex h-full gap-5">

              <div className="relative h-full min-w-0 flex-1 overflow-hidden">
                <img src={Curated3} alt="Curated Offer 3"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105" />

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 to-transparent p-6 text-white">
                  <h2 className="font-serif text-3xl font-normal tracking-wide">
                    Luxury Retreats
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-6 tracking-wide">
                    Experience comfort in extraordinary destinations.
                  </p>
                  <a href="#" className="mt-4 inline-block border border-white/80 px-6 py-2 font-sans text-xs tracking-[2px] transition duration-300 hover:bg-white hover:text-black">
                    EXPLORE MORE
                  </a>
                </div>
              </div>

              <div className="relative h-full min-w-0 flex-1 overflow-hidden">
                <img src={Curated4} alt="Curated Offer 4"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105" />

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/85 to-transparent p-6 text-white">
                  <h2 className="font-serif text-3xl font-normal tracking-wide">
                    Special Privileges
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-6 tracking-wide">
                    Enjoy exclusive benefits and experiences.
                  </p>
                  <a href="#" className="mt-4 inline-block border border-white/80 px-6 py-2 font-sans text-xs tracking-[2px] transition duration-300 hover:bg-white hover:text-black">
                    EXPLORE MORE
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Previous Button */}
        <button
          type="button"
          data-carousel-prev
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/25 text-xl text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#B89A66] hover:bg-[#B89A66]"
        >
          &#8592;
        </button>

        {/* Next Button */}
        <button
          type="button"
          data-carousel-next
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/25 text-xl text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#B89A66] hover:bg-[#B89A66]"
        >
          &#8594;
        </button>

      </div>
    </div>
  );
};

export default Curatedoffers;
