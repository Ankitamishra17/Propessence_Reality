import { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
  FaHeart,
  FaExchangeAlt,
} from "react-icons/fa";

import carousel1 from "../assets/carousel1.jpg";
import carousel2 from "../assets/carousel2.jpg";
import carousel3 from "../assets/carousel3.png";
import carousel4 from "../assets/carousel4.jpeg";

export default function CardSlider() {
  const properties = [
    {
      img: carousel1,
      title: "Ghaziabad  Vijay Nagar 1",
      price: "₹180,000.00",
      oldPrice: "₹250,000.00",
    },
    {
      img: carousel2,
      title: "Greater Noida  Haibatpur",
      price: "₹180,000.00",
      oldPrice: "₹250,000.00",
    },
    {
      img: carousel2,
      title: "Greater Noida  Haibatpur 2",
      price: "₹180,000.00",
      oldPrice: "₹250,000.00",
    },
    {
      img: carousel3,
      title: "IRISH PLATINUM",
    },
    {
      img: carousel4,
      title: "Shri Divine Vasundhara",
    },
  ];

  const [index, setIndex] = useState(0);

  const itemsPerView = 4;
  const maxIndex = properties.length - itemsPerView;

  const next = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${index * (100 / itemsPerView)}%)`,
            }}
          >
            {properties.map((item, i) => (
              <div
                key={i}
                className="min-w-[100%] sm:min-w-[50%] lg:min-w-[25%] px-3"
              >
                <div className="bg-white rounded-xl shadow-md overflow-hidden group">
                  <div className="relative group overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-56 object-cover transition duration-300 group-hover:scale-105"
                    />

                    {item.oldPrice && (
                      <span className="absolute top-3 left-3 bg-yellow-600 text-white text-sm px-2 py-4 rounded-full z-10">
                        -28%
                      </span>
                    )}

                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex justify-end items-center pr-3">
                      <div className="flex flex-col gap-3 bg-white p-2 rounded-lg shadow-md translate-x-10 group-hover:translate-x-0 transition duration-300">
                        <button className="p-2 hover:bg-yellow-600 hover:text-white rounded transition">
                          <FaExchangeAlt />
                        </button>

                        <button className="p-2 hover:bg-yellow-600 hover:text-white rounded transition">
                          <FaSearch />
                        </button>

                        <button className="p-2 hover:bg-yellow-600 hover:text-white rounded transition">
                          <FaHeart />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-2">Property</p>

                    {item.price && (
                      <div className="mb-3">
                        <span className="line-through text-gray-400 mr-2">
                          {item.oldPrice}
                        </span>
                        <span className="text-yellow-600 font-semibold">
                          {item.price}
                        </span>
                      </div>
                    )}

                    <button className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700">
                      {item.price ? "ENQUIRE NOW" : "READ MORE"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-gray-100"
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-gray-100"
        >
          <FaChevronRight />
        </button>

        <div className="flex justify-center mt-6 gap-2">
          {[...Array(maxIndex + 1)].map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === index ? "bg-black" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
