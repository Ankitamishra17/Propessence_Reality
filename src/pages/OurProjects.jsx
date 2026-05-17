import project from "../assets/project.png";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import carousel1 from "../assets/carousel1.jpg";
import carousel2 from "../assets/carousel2.jpg";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.webp";
import service1 from "../assets/service1.jpg";
import service2 from "../assets/service2.png";
import service3 from "../assets/service3.jpg";

const gallery = [
  { image: carousel1 },
  { image: carousel2 },
  { image: project1 },
  { image: project2 },
  { image: project3 },
  { image: service1 },
  { image: service2 },
  { image: service3 },
  { image: project4 },
];

export default function OurProjects() {
  return (
    <>
      {/*  Navbar TOP */}
      <Navbar />

      {/* Hero Image */}
      <div>
        <img
          src={project}
          alt="project"
          className="w-full  sm:h-64 md:h-80 lg:h-96 object-cover"
        />
      </div>

      {/*  Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
          Project <span className="text-yellow-600">Gallery</span>
        </h2>

        <div className="w-14 h-1 bg-yellow-600 mx-auto mt-3 mb-8 md:mb-10"></div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <img
                src={item.image}
                alt="gallery"
                className="w-full h-56 sm:h-64 md:h-72 object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
