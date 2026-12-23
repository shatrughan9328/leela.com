
import React from "react";
import logo from "../assets/logo.svg";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 z-50 w-full">

      <nav className="group border-t border-transparent bg-transparent p-2 transition-all duration-500 hover:border-gray-300 hover:bg-white">

        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-1">

          {/* LEFT: Hamburger + Links */}
          <div className="flex items-center gap-8">

            {/* Hamburger */}
            <button
              aria-label="Menu"
              className="flex flex-col gap-1.5 p-1"
            >
              <span className="block h-0.5 w-9 bg-white transition-colors duration-500 group-hover:bg-black" />
              <span className="block h-0.5 w-9 bg-white transition-colors duration-500 group-hover:bg-black" />
              <span className="block h-0.5 w-9 bg-white transition-colors duration-500 group-hover:bg-black" />
            </button>

            {/* Navigation Links */}
            <ul className="flex flex-wrap items-center gap-8 text-sm font-medium">
              <li>
                <a href="/" className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]">
                  Hotels
                </a>
              </li>

              <li>
                <a href="/company" className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]">
                  Company
                </a>
              </li>

              <li>
                <a href="/team" className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]">
                  Team
                </a>
              </li>

              <li>
                <a href="/features" className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]">
                  Features
                </a>
              </li>
            </ul>

          </div>

          {/* Logo */}
          <img
            src={logo}
            alt="The Leela Logo"
            className="h-12 w-auto relative right-24"
          />

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* Login */}
            <a
              href="/login"
              className="text-sm font-medium text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]"
            >
              Login
            </a>

            {/* Book Now */}
            <button className="border border-[#B89A66] bg-[#B89A66] px-6 py-2 text-sm tracking-widest text-black transition duration-300 hover:bg-transparent hover:text-[#B89A66]">
              Book Now
            </button>

          </div>

        </div>
      </nav>

    </header>
  );
};

export default Navbar;
