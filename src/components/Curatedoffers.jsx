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
        <img src={divider} alt="" className="mx-auto mt-4" />
      </div>

      {/* Carousel */}
      <div
        id="curated-carousel"
        className="relative w-full"
        data-carousel="slide"
      >
        {/* Carousel Wrapper */}
        <div className="relative h-[400px] overflow-hidden">

          {/* Slide 1 */}
          <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <div className="flex gap-5 h-full">

              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                <img
                  src={Curated1}
                  alt="Curated Offer 1"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-serif">Exclusive Experiences</h2>
                  <p className="mt-2 text-sm">
                    Discover exceptional luxury and unforgettable moments.
                  </p>
                  <a href="#" className="inline-block mt-4 border border-white px-5 py-2 hover:bg-white hover:text-black transition">
                    Explore More
                  </a>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                <img
                  src={Curated2}
                  alt="Curated Offer 2"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-serif">Memorable Getaways</h2>
                  <p className="mt-2 text-sm">
                    Create beautiful memories with our special offers.
                  </p>
                  <a href="#" className="inline-block mt-4 border border-white px-5 py-2 hover:bg-white hover:text-black transition">
                    Explore More
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 2 */}
          <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <div className="flex gap-5 h-full">

              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                <img
                  src={Curated2}
                  alt="Curated Offer 2"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-serif">Memorable Getaways</h2>
                  <p className="mt-2 text-sm">
                    Create beautiful memories with our special offers.
                  </p>
                  <a href="#" className="inline-block mt-4 border border-white px-5 py-2">
                    Explore More
                  </a>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                <img
                  src={Curated3}
                  alt="Curated Offer 3"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-serif">Luxury Retreats</h2>
                  <p className="mt-2 text-sm">
                    Experience comfort in extraordinary destinations.
                  </p>
                  <a href="#" className="inline-block mt-4 border border-white px-5 py-2">
                    Explore More
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Slide 3 */}
          <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <div className="flex gap-5 h-full">

              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                <img
                  src={Curated3}
                  alt="Curated Offer 3"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-serif">Luxury Retreats</h2>
                  <p className="mt-2 text-sm">
                    Experience comfort in extraordinary destinations.
                  </p>
                  <a href="#" className="inline-block mt-4 border border-white px-5 py-2">
                    Explore More
                  </a>
                </div>
              </div>

              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                <img
                  src={Curated4}
                  alt="Curated Offer 4"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-serif">Special Privileges</h2>
                  <p className="mt-2 text-sm">
                    Enjoy exclusive benefits and experiences.
                  </p>
                  <a href="#" className="inline-block mt-4 border border-white px-5 py-2">
                    Explore More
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