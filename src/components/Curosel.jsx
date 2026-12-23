import React from "react";
import "@ui-sdk/web/carousel";
import hotel1 from "../assets/hotel1.png";
import hotel2 from "../assets/hotel2.png";
import hotel3 from "../assets/hotel3.png";
import video1 from "../assets/video1.mp4";

const Curosel = () => {
  return (
    <div className="relative w-full">
      {/* Carousel Images */}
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

            <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
              <img
                src={hotel1}
                alt="Luxury hotel 1"
                className="h-full w-full object-cover object-center"
              />
            </ui-carousel-item>

            <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
              <img
                src={hotel2}
                alt="Luxury hotel 2"
                className="h-full w-full object-cover object-center"
              />
            </ui-carousel-item>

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
            className="absolute left-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 px-5 py-3 text-white hover:bg-[#B89A66]"
          >
            Previous
          </button>
        </ui-carousel-previous>

        {/* Next Button */}
        <ui-carousel-next>
          <button
            type="button"
            className="absolute right-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 px-5 py-3 text-white hover:bg-[#B89A66]"
          >
            Next
          </button>
        </ui-carousel-next>
      </ui-carousel>

      {/* Booking Bar */}
      <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 rounded-sm bg-white p-5 shadow-xl">
        {/* Hotel Selection + Date */}
        <div className="flex items-center gap-3">
          <select className="h-12 w-52 border border-gray-300 bg-white px-3 text-gray-800 outline-none">
            <option>Select a Hotel</option>
            <option>Jaipur</option>
            <option>Udaipur</option>
            <option>New Delhi</option>
          </select>

          <input
            type="date"
            className="h-12 w-44 border border-gray-300 bg-white px-3 text-gray-800 outline-none"
          />
        </div>

        {/* Rooms & Guests */}
        <select className="h-12 w-48 border border-gray-300 bg-white px-3 text-gray-800 outline-none">
          <option>1 Room, 2 Guests</option>
          <option>1 Room, 1 Guest</option>
          <option>2 Rooms, 4 Guests</option>
          <option>3 Rooms, 6 Guests</option>
        </select>

        {/* Promo Code */}
        <input
          type="text"
          placeholder="Promo Code"
          className="h-12 w-40 border border-gray-300 bg-white px-3 text-gray-800 outline-none"
        />

        {/* Book Now */}
        <button
          type="button"
          className="h-12 bg-[#B89A66] px-8 font-semibold tracking-wider text-white transition hover:bg-[#9D8050]"
        >
          BOOK NOW
        </button>
      </div>
    </div>
  );
};

export default Curosel;
