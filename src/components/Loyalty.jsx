import React from "react";
import loyalty from "../assets/loyalty.png";
import divider from "../assets/divider-img.svg";

const Loyalty = () => {
  return (
    <div className="flex px-6 mt-5">
      <div className="w-[500px] mt-20">
        <h2 className="text-2xl md:text-3xl font-serif text-[#555] ml-40">Loyalty & Rewards</h2>
        <img src={divider} alt="" />
        <p className="px-5 mt-3 text-md font-serif ">
          Elevating relationships with extraordinary benefits. As a Leela
          DISCOVERY member, enjoy up to 20% savings, complimentary breakfast,
          and DISCOVERY Dollars Rewards.
        </p>

        <div className="flex ml-13">
            <a href="" className="flex items-center justify-center border-1  border-black p-1 w-35 ml-5 mt-10">Sign in</a>
            <a href="" className="flex items-center justify-center border-1  border-black p-1 w-35 ml-5 mt-10">Enroll Now</a>
        </div>
      </div>

      <div className="w-[700px] ml-15">
        <img src={loyalty} alt="" />
      </div>

    </div>
  );
};

export default Loyalty;
