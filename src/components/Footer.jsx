import React from "react";

const Footer = () => {
  return (
    <footer className="w-full h-auto bg-[#292929] text-white px-10 py-12">
      {/* Main Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 */}
        <div className="flex flex-col gap-6 text-sm">
          <a href="" className="hover:text-[#d9bd72] transition">
            About Us
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            The Leela Magazine
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Press Room
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Gift Card
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Connoisseur Club
          </a>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-6 text-sm">
          <a href="" className="hover:text-[#d9bd72] transition">
            Awards
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Careers
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Manage Reservations
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Best Rate Guarantee
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Mahatma Mandir Convention and Exhibition Centre
          </a>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-6 text-sm">
          <a href="" className="hover:text-[#d9bd72] transition">
            Sustainability
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Travel Diaries
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Loyalty
          </a>
          <a href="" className="hover:text-[#d9bd72] transition">
            Contact Us
          </a>
        </div>

        {/* Column 4 - Newsletter */}
        <div className="flex flex-col gap-6">
          <h1 className="text-2xl font-serif">Subscribe to Newsletter</h1>

          {/* Email Input */}
          <div className="flex border-b border-[#c5ae72] pb-2">
            <input
              type="email"
              placeholder="Enter Your Email Id*"
              className="w-full bg-transparent outline-none p-3 text-white placeholder:text-gray-400"
            />

            <button className="bg-[#d9bd72] text-black px-5 py-2 hover:bg-[#c5ae72] transition">
              Subscribe
            </button>
          </div>

          {/* Social Media */}
          <h2 className="text-2xl font-serif">Follow Us</h2>

          <div className="flex items-center gap-6 text-2xl">
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-[#d9bd72] transition"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a
              href="#"
              aria-label="X"
              className="hover:text-[#d9bd72] transition"
            >
              <i className="fa-brands fa-x-twitter"></i>
            </a>

            <a
              href="#"
              aria-label="YouTube"
              className="hover:text-[#d9bd72] transition"
            >
              <i className="fa-brands fa-youtube"></i>
            </a>

            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-[#d9bd72] transition"
            >
              <i className="fa-brands fa-facebook-f"></i>
            </a>

            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-[#d9bd72] transition"
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Investors Section */}
      <div className="border-t border-gray-600 mt-12 pt-8">
        {/* <h2 className="text-lg font-serif mb-6">Investors</h2> */}

        <div className="flex flex-wrap gap-x-4 text-sm">
          <a href="#" className="hover:text-[#d9bd72]">
            Investors: Footer Investor Leela Palaces Hotels & Resorts Limited
            (Equity)
          </a>
          <a href="#" className="hover:text-[#d9bd72]">
           Moonburg Power Private Limited (Debt)
          </a>
          <a href="#" className="hover:text-[#d9bd72]">
           Tulsi Palace Resort Private Limited (Debt)
          </a>
          <a href="#" className="hover:text-[#d9bd72]">
            Investor Queries & Grievance
          </a>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-600 mt-8 pt-6 flex flex-col md:flex-row justify-between gap-5 text-xs text-gray-400">
        <p>
          © 2026 The Leela Palaces, Hotels and Resorts. All Rights Reserved.
        </p>

        <div className="flex flex-wrap gap-6">
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Legal Disclaimer
          </a>
          <a href="#" className="hover:text-white">
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
