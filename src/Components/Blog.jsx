import { useState } from "react";
import {Link} from "react-router-dom"
import {
  FaFacebookF,
  FaWhatsapp,
  FaTelegramPlane,
  FaShareAlt,
  FaRegCommentDots,
} from "react-icons/fa";

import blog from "../assets/blog.png";

export default function Blog() {
  const [activeIndex, setActiveIndex] = useState(null);

  const posts = [
    {
      date: "Blog / 13 Feb 2026",
      title: "5 Mistakes First-Time Property Investors Must Avoid",
      img: blog,
      content:
        "Entering real estate without proper guidance can lead to costly errors.",
    },
    {
      date: "Blog / 13 Feb 2026",
      title: "The Importance of Exit Strategy in Real Estate Investment",
      img: blog,
      content: "Most investors focus only on buying.",
    },
    {
      date: "Blog / 13 Feb 2026",
      title: "Why Luxury Real Estate Is a Strong Long-Term Asset",
      img: blog,
      content: "Luxury real estate is not just about lifestyle.",
    },
  ];

  const toggleShare = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Our Latest <span className="text-yellow-600">Blogs</span>
        </h2>
        <div className="w-14 h-1 bg-yellow-600 mx-auto mt-3 mb-10"></div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition"
            >
              {/* IMAGE */}
              <div className="relative">
               <Link to="/blog">
                 <img
                  src={item.img}
                  alt="blog"
                  className="w-full h-56 object-cover"
                />
               </Link>

                {/* Bottom Bar */}
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-white text-sm">
                  {/* Author */}
                  <span className="flex items-center gap-2">
                    <img
                      src="https://i.pravatar.cc/30"
                      alt="user"
                      className="w-6 h-6 rounded-full"
                    />
                    Debox12345
                  </span>

                  {/* Right Icons */}
                  <div className="flex items-center gap-3 relative">
                    {/* Comment Icon */}
                    <div className="flex items-center gap-1 cursor-pointer">
                      <FaRegCommentDots />
                      <span className="bg-yellow-500 text-white px-2 rounded-full text-xs">
                        0
                      </span>
                    </div>

                    {/* Share Icon */}
                    <div className="relative">
                      <button
                        onClick={() => toggleShare(index)}
                        className="cursor-pointer"
                      >
                        <FaShareAlt />
                      </button>

                      {/* Share Popup */}
                      {activeIndex === index && (
                        <div className="absolute right-0 bottom-8 bg-black text-white p-2 rounded-lg flex gap-2 shadow-lg">
                          <button className="p-2 hover:bg-yellow-600 rounded">
                            <FaFacebookF />
                          </button>

                          <button className="p-2 hover:bg-yellow-600 rounded">
                            <FaWhatsapp />
                          </button>

                          <button className="p-2 hover:bg-yellow-600 rounded">
                            <FaTelegramPlane />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <p className="text-gray-400 text-sm mb-2">{item.date}</p>

                <h3 className="text-lg font-semibold mb-2 hover:text-yellow-600 cursor-pointer">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mb-4">{item.content}</p>

                <button className="text-yellow-600 font-semibold text-sm hover:underline">
                  CONTINUE READING
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
