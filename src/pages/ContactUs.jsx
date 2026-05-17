import contactUs from "../assets/contactUs.png";
import React, { useState } from "react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const faqs = [
  {
    question: "What does Propessence Realty Pvt. Ltd. specialize in?",
    answer:
      "Propessence Realty Pvt. Ltd. is a Pan-India real estate investment advisory firm specializing in residential, commercial, plotted developments, second homes, and most importantly — high-potential pre-launch investment opportunities.Our focus is on strategic entry, appreciation planning, and profitable exit.",
  },
  {
    question: "What are Pre-Launch properties and why invest?",
    answer: `Pre-launch properties are projects offered at the earliest stage before official market launch.

        Benefits include:

        ✔ Lowest entry pricing
        ✔ Higher appreciation potential
        ✔ Priority unit selection
        ✔ Better negotiation flexibility

        At Propessence, we help you identify high-potential pre-launch opportunities backed by research and developer credibility.`,
  },
  {
    question: "How do you verify developers and projects?",
    answer: `We conduct thorough due diligence including
• Developer track record analysis
• Project approvals and documentation checks
• Market demand study
• Location growth potential review`,
  },
  {
    question: "Do you charge brokerage?",
    answer: `Our compensation structure depends on the project and engagement model. In most cases, we are compensated through developer partnerships, ensuring clients receive professional advisory without additional burden.`,
  },
  {
    question: `Do you assist with home loans and documentation?`,
    answer: `Yes. We provide end-to-end investment support including:

• Home loan coordination
• Documentation assistance
• Agreement review support
• Booking to possession guidance

Our goal is to make the process smooth and stress-free.`,
  },
  {
    question: `Can NIRs invest through Propessence?`,
    answer: `Absolutely. We regularly assist NRI clients with:

✔ Investment advisory
✔ Documentation guidance
✔ Digital transactions
✔ Rental yield analysis
✔ Exit strategy planning

We ensure complete transparency and remote support.`,
  },
  {
    question: `How do you help with exit or resale?`,
    answer: `Unlike traditional brokers, we plan your exit strategy at the time of entry.

We assist with:

• Market timing analysis
• Resale support
• Rental positioning
• Appreciation tracking

Our strategy is simple — enter early and exit wisely.`,
  },
];

export default function ContactUs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, subject, message });
  };

  return (
    <>
      {/*  Navbar */}
      <Navbar />

      <div className="relative">
        <img
          src={contactUs}
          alt="contact"
          className="w-full  sm:h-64 md:h-80 lg:h-96 object-cover"
        />
      </div>

      {/*  Main Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-16 grid gap-10 lg:grid-cols-2">
        {/*  FAQ */}
        <div>
          <p className="text-gray-400 text-sm mb-2">INFORMATION QUESTIONS</p>

          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <hr className="bg-gray-300 h-[2px] mb-8" />

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b pb-4">
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span className="text-gray-800 hover:text-yellow-600 font-medium">
                    {faq.question}
                  </span>

                  <span className="text-black text-xl font-bold">
                    {activeIndex === index ? "-" : "+"}
                  </span>
                </button>

                {activeIndex === index && (
                  <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
 <div className="absolute left-1/2 -ml-0.5 w-0.5 h-screen hidden lg:block bg-gray-100 sm-hidden"></div>
        {/* FORM */}
        <div>
          <p className="text-gray-400 text-sm mb-2">INFORMATION ABOUT US</p>

          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            CONTACT US FOR ANY QUESTIONS
          </h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-xl p-5 md:p-8"
          >
            <input
              type="text"
              placeholder="Your name"
              className="w-full mb-4 border rounded-md px-3 py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Your email"
              className="w-full mb-4 border rounded-md px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full mb-4 border rounded-md px-3 py-2"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />

            <textarea
              rows="4"
              placeholder="Your message (optional)"
              className="w-full mb-4 border rounded-md px-3 py-2"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button className="bg-gray-200 px-6 py-2 rounded">SUBMIT</button>
          </form>
        </div>
      </div>

      {/* MAP */}
      <div className="px-4 sm:px-6 md:px-10 pb-10">
        <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow">
          <iframe
            title="map"
            src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Noida&t=&z=12&ie=UTF8&iwloc=B&output=embed"
            className="w-full h-full border-0"
          ></iframe>
        </div>
      </div>

      <Footer />
    </>
  );
}
