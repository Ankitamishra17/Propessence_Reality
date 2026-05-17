import { useState } from "react";
import Navbar from "../Components/Navbar";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";
import aboutUs from "../assets/aboutUs.png";
import blog1 from "../assets/blog1.jpg";
import carousel2 from "../assets/carousel2.jpg";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

const about = [
  {
    title: "Skyline Imperia Residences",
    img: carousel2,
    video: "https://www.youtube.com/embed/XHOmBV4js_E",
    subtitle:
      "Skyline Imperia Residences is an ultra-modern luxury residential development located in one of the fastest-growing corridors",
  },
  {
    title: "Grand Central Business Hub",
    img: blog1,
    video: "https://www.youtube.com/embed/XHOmBV4js_E",
    subtitle:
      "Grand Central Business Hub is a strategically positioned commercial development offering high-street retail shops and modern office spaces.",
  },
];

/*  CARD COMPONENT */
function VideoCard({ item }) {
  const [play, setPlay] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
      {/* IMAGE & VIDEO */}
      <div className="relative w-full h-56 sm:h-64 md:h-72">
        {!play ? (
          <>
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover"
            />

            {/* PLAY BUTTON */}
            <div
              onClick={() => setPlay(true)}
              className="absolute inset-0 flex items-center justify-center cursor-pointer"
            >
              <div className="bg-white/80 backdrop-blur-md rounded-full p-5 shadow-lg hover:scale-110 transition">
                ▶
              </div>
            </div>
          </>
        ) : (
          <iframe
            className="w-full h-full"
            src={`${item.video}?autoplay=1`}
            title="video"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{item.title}</h3>
        <p className="text-gray-500 text-sm mt-1">{item.subtitle}</p>
      </div>
    </div>
  );
}

export default function AboutUs() {
  return (
    <div>
      <Navbar />
      <div className="relative">
        <img
          src={aboutUs}
          alt="aboutUs"
          className="w-full  sm:h-64 md:h-80 lg:h-96 object-cover"
        />
      </div>

      <div className="px-12 w-full py-6">
        <h1 className="text-2xl  md:text-3xl lg:text-4xl font-semibold text-gray-600">
          About Us - Propessence Realty Pvt. Ltd.
        </h1>
        <div className="flex">
          <div className="w-1/2 h-0.5 bg-yellow-600  mt-4 mb-10"></div>
          <div className="w-1/2 h-0.5 bg-gray-300  mt-4 mb-10"></div>
        </div>
        <p className=" text-xl md:text-2xl lg:text-3xl  text-gray-700 mb-4">
          Building Assets. Creating Legacy.
        </p>

        <p className="text-gray-500 leading-relaxed mb-6">
          Propessence Realty Pvt. Ltd. was founded with a clear and powerful
          purpose — to guide investors toward smarter real estate decisions that
          create long-term wealth.
        </p>
        <p className="text-gray-500 leading-relaxed mb-6">
          Our journey began in 2015 as a dedicated real estate advisory
          initiative driven by research, integrity, and strategic thinking. In
          2023, this growing vision evolved into a brand — Propessence Realty
          Pvt. Ltd. And in 2024, the company was officially registered, marking
          a new chapter of structured growth, professionalism, and transparency.
        </p>
        <p className="text-gray-500 leading-relaxed mb-12">
          From humble beginnings to a strong Pan-India presence, we have built
          our foundation on trust, intelligence, and results.
        </p>
        <hr className="bg-gray-800 h-[1px] mb-8" />
      </div>

      <div className="w-full px-6 md:px-12 lg:px-20 py-2 ">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full">
            <img src={project3} className="rounded-lg" alt="project3" />
          </div>
          {/* Content */}
          <div className="w-full ml-8 text-center lg:text-left">
            <h1 className="lg:text-4xl md:text-4xl text-3xl font-semibold text-gray-600">
              Our Philosophy
            </h1>
            <div className="flex">
              <div className="w-1/2 h-0.5 bg-yellow-600  mt-4 mb-10"></div>
              <div className="w-1/2 h-0.5 bg-gray-300  mt-4 mb-10"></div>
            </div>
            <p className="text-gray-500  leading-relaxed mb-6">
              At Propessence, real estate is not just about transactions.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6 ">
              {" "}
              It is about:
            </p>
            <ul className="text-gray-500 leading-relaxed mb-6 list-disc list-inside">
              <li>Building appreciating assets</li>
              <li>Securing financial futures</li>
              <li> Creating generational wealth</li>
              <li>Making informed and confident decisions</li>
            </ul>
            <p className="text-gray-500 leading-relaxed mb-6 ">
              We believe the right property, at the right time, at the right
              entry point — makes all the difference.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              That is why we follow a strategic investment-first approach rather
              than a sales-driven model.
            </p>
          </div>
        </div>
        <hr className="bg-gray-900 h-[2px] mt-14" />
      </div>

      <div className="w-full px-6 md:px-12 lg:px-20 py-14 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* content */}
          <div className="w-full ml-8 items-end lg:text-left">
            <h1 className="text-3xl  md:text-3xl lg:text-4xl font-semibold text-gray-600">
              Our Core Strength - Pre-Launch Investment Expertise
            </h1>

            <div className="w-full h-0.5 bg-yellow-600  mt-4 mb-10"></div>

            <p className="text-gray-500 leading-relaxed mb-2  text-justify justify-end">
              True wealth in real estate is created at the entry stage.
              <br /> We specialize in identifying high-potential pre-launch
              opportunities
              <br /> across India, offering our clients:
            </p>
            <ul className="text-gray-500 leading-relaxed mb-2">
              <li>✔ Lowest entry pricing</li>
              <li>✔ Maximum appreciation potential</li>
              <li>✔ Priority unit selection</li>
              <li>✔ Smart exit strategy planning</li>
            </ul>
            <p className="text-gray-500 leading-relaxed mb-2">
              Our investment philosophy is simple: Enter Early. Grow Smartly.{" "}
              <br />
              Exit Profitably.
            </p>
          </div>
          {/* Image */}
          <div className="w-full">
            <img src={project2} className="rounded-lg" alt="project2" />
          </div>
        </div>
        <hr className="bg-gray-900 h-[2px] mt-12" />
      </div>

      <div className="w-full px-6 mb-14 md:px-12 lg:px-20  bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full">
            {/* image */}
            <img
              src={project1}
              className="rounded-lg h-[450px]"
              alt="project1"
            />
          </div>
          {/* content */}
          <div className="w-full ml-8 text-center lg:text-left">
            <h1 className="text-4xl font-semibold text-gray-600">
              Pan India Network & Strategic Associations
            </h1>

            <div className="w-full h-0.5 bg-yellow-600  mt-4 mb-10"></div>

            <p className="text-gray-500 leading-relaxed mb-2">
              Propessence Realty Pvt. Ltd. operates across India — North to
              South, East to West — collaborating with reputed developers
              nationwide.
              <br /> Our strong developer relationships ensure:
            </p>
            <ul className="text-gray-500 leading-relaxed mb-2  list-disc list-inside">
              <li>Building appreciating assets</li>
              <li>Securing financial futures</li>
              <li> Creating generational wealth</li>
              <li>Making informed and confident decisions</li>
            </ul>
            <p className="text-gray-500 leading-relaxed mb-2">
              We are also closely associated with Atulyam Infratech Pvt. Ltd.,
              strengthening our advisory ecosystem and expanding access to
              strategic markets. These partnerships allow us to deliver wider
              project access, stronger negotiation power, and complete
              end-to-end support for our clients.
            </p>
          </div>
        </div>
      </div>

      <Contact />

      {/*  VIDEO CARDS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {about.map((item, index) => (
          <VideoCard key={index} item={item} />
        ))}
      </div>

      <Footer />
    </div>
  );
}
