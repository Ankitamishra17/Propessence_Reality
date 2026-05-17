import service from "../assets/service.png";
import Navbar from "../Components/Navbar";
import Contact from "../Components/Contact";
import WhyChoose from "../Components/WhyChoose";
import Footer from "../Components/Footer";
import { FaPhone } from "react-icons/fa6";
import project3 from "../assets/project3.jpg";
import project1 from "../assets/project1.jpg";
import service1 from "../assets/service1.jpg";
import carousel1 from "../assets/carousel1.jpg";
import service2 from "../assets/service2.png";
import service3 from "../assets/service3.jpg";

const services = [
  {
    title: "Residential Advisory",
    img: project3,
    subtitle: `We guide clients in acquiring premium residential properties including luxury apartments, villas, gated communities, and ready-to-move homes.`,
  },
  {
    title: "Commercial Investment Solutions",
    img: project1,
    subtitle: `We assist investors in acquiring office spaces, retail units, and income-generating commercial assets across high-demand locations.`,
  },
  {
    title: "Pre-Launch Investment Opportunity",
    img: service1,
    subtitle: `Pre-launch investments are our core expertise and the foundation of wealth creation. Enter early, grow strategically, exit profitably.`,
  },
  {
    title: "Plotted Development Advisory",
    img: carousel1,
    subtitle: `We offer advisory in strategically located plotted developments and land investments in emerging growth corridors.`,
  },
  {
    title: "Second Home & Holiday Investments",
    img: service2,
    subtitle: `We assist clients in acquiring luxury holiday homes, weekend villas, and resort-style residences in premium lifestyle destinations.`,
  },
  {
    title: "Pan-India Developer Network Access",
    img: service3,
    subtitle: `Clients benefit from early launch access, competitive pricing, verified projects, and strong developer partnerships.`,
  },
];

export default function OurServices() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <div className="relative">
        <img
          src={service}
          alt="service"
          className="w-full  sm:h-64 md:h-80 lg:h-96 object-cover"
        />
      </div>
      <div className="text-center px-4 md:px-10 py-10">
        <span className="bg-yellow-600 text-white px-4 py-2 rounded text-xs md:text-sm">
          PROPESSENCE REALTY PVT. LTD.
        </span>

        <h2 className="text-2xl md:text-4xl font-semibold mt-4">
          Our <span className="text-yellow-600">Services</span>
        </h2>

        <div className="w-14 h-1 bg-yellow-600 mx-auto mt-3 mb-4"></div>

        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          At Propessence Realty Pvt. Ltd., we provide research-driven,
          investment-focused real estate advisory designed to help clients build
          long-term wealth through smart property decisions. Our approach is not
          transactional — it is strategic, transparent, and result-oriented.
        </p>
      </div>

      {/*  card */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pb-14">
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover p-4 rounded-t-xl"
              />

              {/* content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                  {item.subtitle}
                </p>

                {/* Button */}
                <button className="mt-5 bg-yellow-600 text-white py-2 rounded-md hover:bg-yellow-500 transition flex items-center justify-center gap-2">
                  <FaPhone />
                  ENQUIRY NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Contact />
      <WhyChoose />
      <Footer />
    </>
  );
}
