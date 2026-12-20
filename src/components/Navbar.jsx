import React from "react";
import logo from "../assets/logo.svg";

const Navbar = () => {
  return (
    <header className="fixed w-full top-0 left-0 z-50">
      {/* Secondary Navbar */}
      <nav className="bg-gray-500 border-t border-gray-700 p-2">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* LEFT: hamburger + links */}
          <div className="flex items-center gap-8">
            {/* Hamburger */}
            <button aria-label="Menu" className="flex flex-col gap-1.5 p-1">
              <span className="block h-0.5 w-9 bg-white" />
              <span className="block h-0.5 w-9 bg-white" />
              <span className="block h-0.5 w-9 bg-white" />
            </button>

            <ul className="flex flex-wrap items-center gap-8 text-sm font-medium text-white">
              <li>
                <a href="/" className="hover:text-blue-400">
                  Hotels
                </a>
              </li>

              <li>
                <a href="/company" className="hover:text-blue-400">
                  Company
                </a>
              </li>

              <li>
                <a href="/team" className="hover:text-blue-400">
                  Team
                </a>
              </li>

              <li>
                <a href="/features" className="hover:text-blue-400">
                  Features
                </a>
              </li>
            </ul>
          </div>

          <img src={logo} alt="The Leela Logo" className="h-12 w-auto" />

          {/* right side navbar */}
          <div className="flex items-center gap-4">
            {/* login link*/}
            <a
              href="/login"
              className="text-sm font-medium text-blue-400 hover:underline"
            >
              Login
            </a>
            {/* book now */}
            <button className="border border-[#B89A66] bg-[#B89A66] px-6 py-2 text-sm tracking-widest text-black hover:bg-transparent hover:text-[#B89A66] transition duration-300">
              Book Now
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
