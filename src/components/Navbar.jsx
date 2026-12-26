
import React from "react";
import logo from "../assets/logo.svg";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";

const Navbar = () => {
  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full">

        <nav className="group border-t border-transparent bg-transparent p-2 transition-all duration-500 hover:border-gray-300 hover:bg-white">

          <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-1">

            {/* LEFT SIDE */}
            <div className="flex items-center gap-8">

              {/* HAMBURGER */}
              <label
                htmlFor="sidebar-toggle"
                aria-label="Open Menu"
                className="flex cursor-pointer flex-col gap-1.5 p-1"
              >
                <span className="block h-0.5 w-9 bg-white transition-colors duration-500 group-hover:bg-black" />
                <span className="block h-0.5 w-9 bg-white transition-colors duration-500 group-hover:bg-black" />
                <span className="block h-0.5 w-9 bg-white transition-colors duration-500 group-hover:bg-black" />
              </label>

              {/* NAVIGATION LINKS */}
              <ul className="flex items-center gap-8 text-sm font-medium">

                {/* HOTELS */}
                <li className="group/hotels relative">

                  <Link
                    to="/"
                    className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]"
                  >
                    Hotels
                  </Link>

                  {/* HOTELS MEGA MENU */}
                  <div className="invisible fixed left-0 top-[65px] z-[100] w-full -translate-y-2 bg-[#f7f5e9] px-8 py-5 opacity-0 shadow-md transition-all duration-300 group-hover/hotels:visible group-hover/hotels:translate-y-0 group-hover/hotels:opacity-100">

                    <div className="grid grid-cols-[190px_1fr] gap-8">

                      {/* LEFT CATEGORIES */}
                      <div className="flex flex-col items-start gap-6 font-serif text-[16px]">

                        <a
                          href="#"
                          className="border-b border-[#a58a38] pb-2 text-[#a58a38]"
                        >
                          All Hotels
                        </a>

                        <a href="#" className="transition-colors hover:text-[#a58a38]">
                          Palaces
                        </a>

                        <a href="#" className="transition-colors hover:text-[#a58a38]">
                          Hotels
                        </a>

                        <a href="#" className="transition-colors hover:text-[#a58a38]">
                          Resorts
                        </a>

                      </div>

                      {/* RIGHT HOTEL LOCATIONS */}
                      <div className="grid grid-cols-3 gap-x-10 gap-y-5">

                        {/* COLUMN 1 */}
                        <div className="space-y-5">

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Bengaluru</h3>
                            <p className="mb-1 text-[14px]">The Leela Palace Bengaluru</p>
                            <p className="text-[14px]">The Leela Bhartiya City Bengaluru</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Jaipur</h3>
                            <p className="text-[14px]">The Leela Palace Jaipur</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Hyderabad</h3>
                            <p className="text-[14px]">The Leela Hyderabad</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Gandhinagar</h3>
                            <p className="text-[14px]">The Leela Gandhinagar</p>
                          </div>

                        </div>

                        {/* COLUMN 2 */}
                        <div className="space-y-5">

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Coorg</h3>
                            <p className="text-[14px]">The Leela Coorg Forest Sanctuary</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Delhi</h3>
                            <p className="mb-1 text-[14px]">The Leela Palace New Delhi</p>
                            <p className="text-[14px]">The Leela Ambience Convention Hotel Delhi</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Ashtamudi</h3>
                            <p className="text-[14px]">The Leela Ashtamudi, A Raviz Hotel</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Gurugram</h3>
                            <p className="text-[14px]">The Leela Ambience Gurugram Hotel & Residences</p>
                          </div>

                        </div>

                        {/* COLUMN 3 */}
                        <div className="space-y-5">

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Chennai</h3>
                            <p className="text-[14px]">The Leela Palace Chennai</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Udaipur</h3>
                            <p className="text-[14px]">The Leela Palace Udaipur</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Kovalam</h3>
                            <p className="text-[14px]">The Leela Kovalam, A Raviz Hotel</p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-serif text-[18px]">Mumbai</h3>
                            <p className="text-[14px]">The Leela Mumbai</p>
                          </div>

                        </div>

                      </div>
                    </div>
                  </div>

                </li>

                {/* EXPERIENCES */}
                <li>
                  <Link
                    to="/experience"
                    className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]"
                  >
                    Experiences
                  </Link>
                </li>

                {/* OFFERS */}
                <li>
                  <Link
                    to="/offer"
                    className="text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]"
                  >
                    Offers
                  </Link>
                </li>

              </ul>
            </div>

            {/* LOGO */}
            <img
              src={logo}
              alt="The Leela Logo"
              className="relative right-24 h-12 w-auto"
            />

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4">

              <Link
                to="/login"
                className="text-sm font-medium text-white transition-colors duration-500 group-hover:text-black hover:text-[#B89A66]"
              >
                Login
              </Link>

              <button className="border border-[#B89A66] bg-[#B89A66] px-6 py-2 text-sm tracking-widest text-black transition duration-300 hover:bg-transparent hover:text-[#B89A66]">
                Book Now
              </button>

            </div>

          </div>
        </nav>
      </header>

      {/* SIDEBAR TOGGLE */}
      <input
        type="checkbox"
        id="sidebar-toggle"
        className="peer hidden"
      />

      {/* SIDEBAR */}
      <Sidebar />

    </>
  );
};

export default Navbar;
