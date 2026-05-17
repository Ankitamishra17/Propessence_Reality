import { useState, useEffect } from "react";
import {Link} from "react-router-dom"
import carousel1 from "../assets/carousel1.jpg";
import carousel2 from "../assets/carousel2.jpg";
import carousel3 from "../assets/carousel3.png";
import carousel4 from "../assets/carousel4.jpeg";

export default function Gallery() {
  const images = [
    carousel1,
    carousel2,
    carousel3,
    carousel4,
    carousel1,
    carousel2,
  ];

  const [index, setIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(4);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = images.length - itemsPerView;

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
      
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Project <span className="text-yellow-600">Gallery</span>
        </h2>
        <div className="w-14 h-1 bg-yellow-600 mx-auto mt-3 mb-10"></div>

      
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${(index * 100) / itemsPerView}%)`,
            }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className="min-w-[100%] sm:min-w-[50%] lg:min-w-[25%] px-3"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={img}
                    alt="project"
                    className="w-full h-52 sm:h-56 md:h-60 object-cover rounded-xl hover:scale-105 transition duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        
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

        <div className="flex justify-center mt-8">
          <Link to ="/projects"className="bg-yellow-600 text-white px-6 py-3 rounded-md hover:bg-yellow-700 transition">
            VIEW MORE PROJECTS →
          </Link>
        </div>
      </div>
    </section>
  );
}
