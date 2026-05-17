import { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import blog1 from "../assets/blog1.jpg";
import blog from "../assets/blog.png";

import {
  FaFacebookF,
  FaWhatsapp,
  FaTelegramPlane,
  FaShareAlt,
  FaRegCommentDots,
} from "react-icons/fa";

const posts = [
  {
    date: "13 FEB",
    title: "5 Mistakes First-Time Property Investors Must Avoid",
    img: blog,
    content:
      "Entering real estate without proper guidance can lead to costly errors.",
  },
  {
    date: "13 FEB",
    title: "The Importance of Exit Strategy in Real Estate Investment",
    img: blog,
    content:
      "Most investors focus only on buying. Smart investors plan their exit at the time of entr...",
  },
  {
    date: "13 FEB",
    title: "Why Luxury Real Estate Is a Strong Long-Term Asset",
    img: blog,
    content:
      "Luxury real estate is not just about lifestyle — it is about asset positioning.",
  },
  {
    date: "13 FEB",
    title: "How to Identify a High-Growth Real Estate Location",
    img: blog,
    content:
      "Location is the foundation of successful property investment. But growth doesn’t happen ...",
  },
  {
    date: "13 FEB",
    title: "Why Pre-Launch Properties Create Maximum Wealth",
    img: blog,
    content:
      "In real estate, timing is everything. The difference between an average investment and a...",
  },
  {
    date: "13 FEB",
    title: "Residential vs Commercial Real Estate",
    img: blog,
    content:
      "Both residential and commercial real estate offer unique advantages.",
  },
];

export default function Blog() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleShare = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/*  Hero Section */}
      <div className="relative">
        <img
          src={blog1}
          alt="blog1"
          className="w-full sm:h-64 md:h-80 lg:h-96 object-cover"
        />

        <h1
          className="absolute inset-0 flex items-center justify-center text-white 
        text-3xl sm:text-4xl md:text-5xl font-bold"
        >
          Blog
        </h1>
      </div>

      {/* Blog Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-16">
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              {/* IMAGE */}
              <div className="relative">
                <img
                  src={item.img}
                  alt="blog"
                  className="w-full h-48 sm:h-56 md:h-60 object-cover"
                />

                {/* DATE BOX */}
                <div className="absolute top-3 left-3 bg-white px-3 py-2 rounded text-center shadow">
                  <p className="text-lg font-semibold leading-none">13</p>
                  <p className="text-xs text-gray-500">FEB</p>
                </div>

                {/* BOTTOM BAR */}
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-white text-sm">
                  <span className="flex items-center gap-2">
                    <img
                      src="https://i.pravatar.cc/30"
                      className="w-6 h-6 rounded-full"
                    />
                    Debox12345
                  </span>

                  <div className="flex items-center gap-3 relative">
                    <div className="flex items-center gap-1">
                      <FaRegCommentDots />
                      <span className="bg-yellow-500 px-2 rounded-full text-xs">
                        0
                      </span>
                    </div>

                    <div className="relative">
                      <button onClick={() => toggleShare(index)}>
                        <FaShareAlt />
                      </button>

                      {activeIndex === index && (
                        <div className="absolute right-0 bottom-8 bg-black text-white p-2 rounded flex gap-2">
                          <FaFacebookF />
                          <FaWhatsapp />
                          <FaTelegramPlane />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-4  mb-2 sm:p-5 text-center">
                {/* BLOG TAG */}
                <span className="bg-yellow-600 text-white text-xs px-3 py-1 rounded">
                  BLOG
                </span>

                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold  text-black hover:text-gray-400 cursor-pointer mt-3 mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mb-3">{item.content}</p>

                <button className="text-yellow-600 text-sm font-semibold">
                  CONTINUE READING
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
