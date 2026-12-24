
import React from "react";

const Loginpage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfcf5] px-5 py-12">

      <div className="w-full max-w-md bg-white p-8 md:p-12 shadow-lg border border-[#e8e3d5]">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl text-[#292929]">
            Sign in with
          </h1>

          <h2 className="font-serif text-2xl text-[#b89a66] mt-2 tracking-wider">
            Leela DISCOVERY
          </h2>

          <p className="text-gray-500 text-sm mt-4">
            Welcome back! Please enter your details.
          </p>
        </div>

        {/* Input Fields */}
        <div className="flex flex-col gap-6">

          <input
            type="email"
            placeholder="Email*"
            className="w-full border-b border-gray-400 px-2 py-3 outline-none focus:border-[#b89a66] transition"
          />

          <input
            type="password"
            placeholder="Password*"
            className="w-full border-b border-gray-400 px-2 py-3 outline-none focus:border-[#b89a66] transition"
          />

        </div>

        {/* Links */}
        <div className="flex justify-between items-center mt-7 text-sm">

          <a
            href=""
            className="text-[#a88a55] hover:underline"
          >
            Forgot Password?
          </a>

          <a
            href=""
            className="text-[#a88a55] hover:underline"
          >
            Create an Account
          </a>

        </div>

        {/* Login Button */}
        <button className="w-full bg-[#b89a66] text-white py-3 mt-9 tracking-widest font-serif hover:bg-[#292929] transition duration-300 cursor-pointer">
          LOGIN
        </button>

      </div>
    </div>
  );
};

export default Loginpage;
