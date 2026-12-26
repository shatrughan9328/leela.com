
import React from "react";
import about1 from "../assets/about1.png";
import divider from "../assets/divider-img.svg";

const About = () => {
  return (
    <div className="bg-[#faf9f5] py-16">

      <div className="flex items-center justify-between gap-14">

        {/* LEFT CONTENT */}
        <div className="ml-10 w-1/3 px-9">

          <h1 className="mb-6 ml-12 font-serif text-4xl font-normal tracking-wide text-[#292929]">
            About The Leela
          </h1>

          <img
            src={divider}
            alt=""
            className="mb-6 w-120"
          />

          <p className="font-sans text-[15px] leading-8 tracking-wide text-[#555555]">
            The keeper of grand legacies. The custodian of rich cultures. The
            epitome of true Indian luxury, where every space is a celebration of
            India's rich heritage, expressed through our opulent architecture,
            intricate art and gracious service. Rooted in the philosophy of
            Atithi Devo Bhava - Guest is God, every experience is thoughtfully
            curated to honour our guests with warmth, splendour and timeless
            elegance.
          </p>

          {/* READ MORE BUTTON */}
          <a
            href="#"
            className="group relative mt-9 inline-flex items-center gap-4 overflow-hidden border border-[#B89A66] px-8 py-3 font-sans text-[12px] font-semibold tracking-[3px] text-[#292929] transition-all duration-500 hover:bg-[#B89A66] hover:text-white"
          >
            <span>READ MORE</span>

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="w-2/3 px-4 py-3">

          <img
            src={about1}
            alt="About The Leela"
            className="h-[520px] w-full object-cover"
          />

        </div>

      </div>
    </div>
  );
};

export default About;
