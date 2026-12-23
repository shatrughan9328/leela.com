
import React, { useState } from "react";

import divider from "../assets/divider-img.svg";

import slider from "../assets/slider.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import slider4 from "../assets/slider4.png";

const Hotel_Resorts = () => {

  const [current, setCurrent] = useState(0);

  const hotels = [
    {
      image: slider,
      name: "The Leela Bhartiya",
      location: "City Bengaluru",
    },
    {
      image: slider2,
      name: "The Leela Ambience",
      location: "Convention Hotel Delhi",
    },
    {
      image: slider3,
      name: "The Leela",
      location: "Gandhinagar",
    },
    {
      image: slider4,
      name: "The Leela Palace",
      location: "New Delhi",
    },
  ];

  const nextSlide = () => {
    setCurrent((current + 1) % hotels.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + hotels.length) % hotels.length);
  };

  return (
    <div className="w-full py-10">

      {/* Heading */}
      <p className="text-black text-center text-3xl font-semibold">
        Luxury Palaces, Hotels & Resorts
      </p>

      <img
        src={divider}
        alt="Divider"
        className="mx-auto mt-5"
      />

      {/* Categories */}
      <div className="flex justify-center gap-13 mt-5 mb-8">
        <a href="">All Hotels</a>
        <a href="">Palaces</a>
        <a href="">Hotels</a>
        <a href="">Resorts</a>
      </div>

      {/* Hotel Slider */}
      <div className="relative px-20">

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="absolute left-5 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow text-2xl"
        >
          ❮
        </button>

        {/* Cards */}
        <div className="flex gap-4 overflow-hidden">

          {hotels.slice(current, current + 3).map((hotel, index) => (

            <div
              key={index}
              className="w-1/3 shrink-0 border border-yellow-200"
            >

              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-96 object-cover"
              />

              <div className="text-center py-3">
                <p className="text-2xl font-serif">
                  {hotel.name}
                </p>

                <p className="text-2xl font-serif">
                  {hotel.location}
                </p>
              </div>

            </div>

          ))}

        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow text-2xl"
        >
          ❯
        </button>

      </div>

    </div>
  );
};

export default Hotel_Resorts;
