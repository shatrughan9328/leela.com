import React from "react";
import about1 from "../assets/about1.png";
import divider from "../assets/divider-img.svg";

const About = () => {
  return (
    <div>
      <div className="flex justify-between items-center gap-12">
        <div className="left w-1/3 px-9 ml-10">
          <h1 className="text-3xl font-semibold mb-6 ml-12">About The Leela</h1>
          <img src={divider} alt="" className="mb-3" />
          <p className="">
            The keeper of grand legacies. The custodian of rich cultures. The
            epitome of true Indian luxury, where every space is a celebration of
            India's rich heritage, expressed through our opulent architecture,
            intricate art and gracious service. Rooted in the philosophy of
            Atithi Devo Bhava - Guest is God, every experience is thoughtfully
            curated to honour our guests with warmth, splendour and timeless
            elegance
          </p>
          {/* <button className="border black-4 p-2  mt-3 h-auto w-35"><a href="">Read More</a></button> */}
          <a
            href="#"
            className="flex items-center justify-center border-1  border-black p-2 w-35 ml-5 mt-10"
          >
            Read More
          </a>
        </div>
        <div className="right px-4 py-3">
          <img src={about1} alt="" />
        </div>
      </div>
    </div>
  );
};

export default About;
