
import React from "react";
import "@ui-sdk/web/carousel";

import hotel1 from "../assets/hotel1.png";
import hotel2 from "../assets/hotel2.png";
import hotel3 from "../assets/hotel3.png";
import video1 from "../assets/video1.mp4";

const Curosel = () => {
  return (
    <div className="relative w-full">

      {/* Carousel */}
      <ui-carousel aria-label="Hotel carousel" className="block w-full">

        <ui-carousel-viewport className="h-[85vh] min-h-[550px] w-full overflow-hidden">

          <ui-carousel-content className="flex h-full">

            {/* First Slide - Video */}
            <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
              <video
                src={video1}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            </ui-carousel-item>

            {/* Second Slide */}
            <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
              <img
                src={hotel1}
                alt="Luxury hotel 1"
                className="h-full w-full object-cover object-center"
              />
            </ui-carousel-item>

            {/* Third Slide */}
            <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
              <img
                src={hotel2}
                alt="Luxury hotel 2"
                className="h-full w-full object-cover object-center"
              />
            </ui-carousel-item>

            {/* Fourth Slide */}
            <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
              <img
                src={hotel3}
                alt="Luxury hotel 3"
                className="h-full w-full object-cover object-center"
              />
            </ui-carousel-item>

          </ui-carousel-content>
        </ui-carousel-viewport>

        {/* Previous Button */}
        <ui-carousel-previous>
          <button
            type="button"
            aria-label="Previous Slide"
            className="absolute left-8 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-2xl text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#B89A66] hover:bg-[#B89A66]"
          >
            &#8592;
          </button>
        </ui-carousel-previous>

        {/* Next Button */}
        <ui-carousel-next>
          <button
            type="button"
            aria-label="Next Slide"
            className="absolute right-8 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-2xl text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#B89A66] hover:bg-[#B89A66]"
          >
            &#8594;
          </button>
        </ui-carousel-next>

      </ui-carousel>

      {/* Booking Bar */}
      <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 border border-[#e5dfd3] bg-[#faf9f6] p-5 shadow-lg">

        {/* Hotel Selection */}
        <select className="h-12 w-52 border-b border-[#c9b99b] bg-transparent px-3 font-serif text-sm text-[#292929] outline-none transition focus:border-[#a88b5b]">
          <option>Select a Hotel</option>
          <option>Jaipur</option>
          <option>Udaipur</option>
          <option>New Delhi</option>
        </select>

        {/* Date */}
        <input
          type="date"
          className="h-12 w-44 border-b border-[#c9b99b] bg-transparent px-3 font-sans text-sm text-[#292929] outline-none transition focus:border-[#a88b5b]"
        />

        {/* Rooms & Guests */}
        <select className="h-12 w-48 border-b border-[#c9b99b] bg-transparent px-3 font-serif text-sm text-[#292929] outline-none transition focus:border-[#a88b5b]">
          <option>1 Room, 2 Guests</option>
          <option>1 Room, 1 Guest</option>
          <option>2 Rooms, 4 Guests</option>
          <option>3 Rooms, 6 Guests</option>
        </select>

        {/* Promo Code */}
        <input
          type="text"
          placeholder="Promo Code"
          className="h-12 w-40 border-b border-[#c9b99b] bg-transparent px-3 font-sans text-sm text-[#292929] outline-none placeholder:text-gray-400 transition focus:border-[#a88b5b]"
        />

        {/* Book Now */}
        <button
          type="button"
          className="h-12 bg-[#a88b5b] px-8 font-sans text-xs font-medium tracking-[2px] text-white transition duration-300 hover:bg-[#292929]"
        >
          BOOK NOW
        </button>

      </div>

    </div>
  );
};

export default Curosel;
