
import { ChevronDown } from "lucide-react";

const categories = [
  "Stay",
  "Experiences & Wellness",
  "Dining",
  "Reservations & Support",
  "Events & Celebrations",
  "Offers & Loyalty",
  "Brand",
];

const questions = [
  "What sets a stay at The Leela Palaces, Hotels & Resorts apart from other luxury hotels?",
  "Are The Leela hotels a good option for families travelling together?",
  "What makes The Leela a special choice for a romantic getaway or honeymoon?",
  "Does The Leela provide butler service for guests?",
  "In which key destinations across India can I find a Leela property?",
];

function FAQs() {
  return (
    <section className="bg-[#fcfbf4] px-6 md:px-[60px] py-10">

      <h2 className="font-serif text-4xl text-[#39352e]">
        FAQs
      </h2>

      <p className="text-gray-600 mt-1">
        Find answers to your frequently asked questions
      </p>

      {/* Categories */}
      <div className="flex gap-3 mt-5 overflow-x-auto pb-2">

        {categories.map((category, index) => (
          <button
            key={index}
            className={`whitespace-nowrap rounded-full border border-[#9c801e] px-7 py-2 text-sm ${
              index === 0
                ? "bg-[#94751b] text-white"
                : "text-black"
            }`}
          >
            {category}
          </button>
        ))}

      </div>

      {/* Questions */}
      <div className="mt-9 space-y-2">

        {questions.map((question, index) => (
          <div
            key={index}
            className="border border-[#e9e6da] shadow-sm"
          >

            <div className="flex justify-between items-center px-5 py-4">

              <p className="font-serif text-lg text-[#39352e]">
                {question}
              </p>

              <ChevronDown size={20} />

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FAQs;
