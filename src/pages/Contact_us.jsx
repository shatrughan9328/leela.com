
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import contact from '../assets/contact.png'

const Contact_us = () => {

  const contactNumbers = [
    {
      title: "Hong Kong Toll Free",
      number: "800 906 444"
    },
    {
      title: "Singapore Toll Free",
      number: "1800 223 4444"
    },
    {
      title: "India Toll Free",
      number: "1800 1031 444"
    },
    {
      title: "Other Countries",
      number: "+91 124 4425 444"
    },
    {
      title: "USA Toll Free",
      number: "855 670 3444"
    },
    {
      title: "UK Toll Free",
      number: "08 000 26 1111"
    }
  ]

  return (
    <>
      <Navbar />

      {/* Contact Banner */}
      <div className="w-full">
        <img
          src={contact}
          alt="The Leela Contact Us"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Contact Information */}
      <section className="bg-[#fcfbf4] px-50 md:px-[100px] py-10">

        <h1 className="font-serif text-3xl md:text-4xl text-[#55534c]">
          Contact Us
        </h1>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-x-7 gap-y-4 mt-10 text-sm md:text-base">

          <a href="#reservations" className="text-[#947c2d] underline underline-offset-8">
            Reservations
          </a>

          <a href="#hotels" className="hover:text-[#947c2d]">
            Hotels
          </a>

          <a href="#offices" className="hover:text-[#947c2d]">
            Our offices
          </a>

          <a href="#convention" className="hover:text-[#947c2d]">
            Convention Centre
          </a>

          <a href="#feedback" className="hover:text-[#947c2d]">
            Guest Feedback
          </a>

          <a href="#investors" className="hover:text-[#947c2d]">
            Investor Queries & Grievance
          </a>

        </div>

        {/* Reservation Details */}
        <div id="reservations" className="text-center mt-10 text-sm text-[#66645e]">

          <p>
            To contact one of our Reservations Associate at The Leela Reservations Worldwide,
            you may either write on:
          </p>

          <p className="mt-1">
            <a
              href="mailto:reservations@theleela.com"
              className="text-[#b27a28] font-semibold"
            >
              reservations@theleela.com
            </a>
            {" "}or Call on any of the numbers listed along side.
          </p>

        </div>

        {/* Contact Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-5 text-center mt-12">

          {contactNumbers.map((item, index) => (
            <div key={index}>

              <h2 className="font-serif text-xl md:text-2xl text-[#29251f]">
                {item.title}
              </h2>

              <p className="text-[#77746c] mt-1">
                {item.number}
              </p>

            </div>
          ))}

        </div>

        {/* Enquire Now Form */}
        <div className="mt-14">

          <h2 className="font-serif text-3xl text-[#66645e] mb-10">
            Enquire Now
          </h2>

          <form className="w-full">

            {/* Name and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <input
                  type="text"
                  placeholder="Name*"
                  required
                  className="w-full border border-[#c9c6bb] px-3 py-3 text-sm outline-none focus:border-[#94751b]"
                />
              </div>

              <div className="flex border border-[#c9c6bb] items-center px-3">

                <span className="text-sm whitespace-nowrap">
                  🇮🇳 +91
                </span>

                <span className="text-gray-400 mx-3">⌄</span>

                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full py-3 text-sm outline-none"
                />

              </div>

              {/* Email and Hotel */}
              <input
                type="email"
                placeholder="Email*"
                required
                className="w-full border border-[#c9c6bb] px-3 py-3 text-sm outline-none focus:border-[#94751b]"
              />

              <select
                required
                defaultValue=""
                className="w-full border border-[#c9c6bb] px-3 py-3 text-sm outline-none bg-transparent"
              >
                <option value="" disabled>Hotel*</option>
                <option> The Leela Palace New Delhi </option>
                <option> The Leela Palace Bengaluru </option>
                <option> The Leela Palace Chennai </option>
                <option> The Leela Palace Jaipur </option>
                <option> The Leela Palace Udaipur </option>
                <option> The Leela Mumbai </option>
              </select>

            </div>

            {/* Message */}
            <textarea
              placeholder="Message"
              rows="4"
              className="w-full border border-[#c9c6bb] px-3 py-3 mt-4 text-sm outline-none resize-y focus:border-[#94751b]"
            ></textarea>

            {/* Checkboxes */}
            <div className="mt-4 space-y-3 text-xs text-[#66645e]">

              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5 accent-[#94751b]"
                />

                <span>
                  I agree to receive updates, offers, via email, sms, rcs & Whatsapp.*
                </span>
              </label>

              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 accent-[#94751b]"
                />

                <span>
                  I have read the Privacy Policy and agree to share my name,
                  email and consent choices with GoTrust for consent management.
                </span>
              </label>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-7 bg-[#94751b] text-white px-10 py-3 text-sm hover:bg-[#765c13] transition"
            >
              SUBMIT
            </button>

          </form>

        </div>

      </section>

      <Footer />

    </>
  )
}

export default Contact_us
