
import React from "react";

const Sidebar = () => {
  return (
    <div className="fixed top-0 left-0 z-[9999] h-screen w-full max-w-[350px] overflow-y-auto bg-[#f7f5e9] px-6 pt-2 -translate-x-full peer-checked:translate-x-0 transition-transform duration-500">

      {/* Close Button */}
      <label
        htmlFor="sidebar-toggle"
        className="absolute right-6 top-5 cursor-pointer text-2xl text-black"
      >
        ✕
      </label>

      {/* Sidebar Content */}
      <div className="mt-16">

        <button className="mb-8 w-full bg-[#B89A66] py-3 text-sm tracking-widest text-black">
          BOOK A STAY
        </button>

        <ul className="space-y-6 text-sm tracking-widest text-gray-800">

          <li>HOME</li>

          <li>
            <details>
              <summary className="cursor-pointer">HOTELS</summary>
              <div className="ml-4 mt-3 space-y-3">
                <p>India</p>
                <p>International</p>
              </div>
            </details>
          </li>

          <li>
            <details>
              <summary className="cursor-pointer">EXPERIENCES</summary>
              <div className="ml-4 mt-3 space-y-3">
                <p>Dining</p>
                <p>Wellness</p>
              </div>
            </details>
          </li>

          <li>OFFERS</li>
          <li>EXPLORE</li>
          <li>LOYALTY & REWARDS</li>
          <li>I PREFER HOTEL REWARDS</li>

          <li>
            <details>
              <summary className="cursor-pointer">OUR STORY</summary>
              <div className="ml-4 mt-3 space-y-3">
                <p>About Us</p>
                <p>Our Legacy</p>
              </div>
            </details>
          </li>

          <li>ICONS OF INDIA BY THE LEELA</li>
          <li>SUSTAINABILITY</li>
          <li>MANAGE RESERVATIONS</li>
          <li>GIFT CARDS</li>

          <li>
            <details>
              <summary className="cursor-pointer">INVESTORS</summary>
              <div className="ml-4 mt-3 space-y-3">
                <p>Investor Relations</p>
              </div>
            </details>
          </li>

          <li>FUTURE OPENINGS</li>

        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
