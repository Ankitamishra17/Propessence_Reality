import { FaPhone } from "react-icons/fa6";
import  {Link} from  "react-router-dom"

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
    subtitle:
      "Our advisory includes detailed location analysis, developer background verification, pricing comparison, and inventory selection guidance. ",
  },
  {
    title: "Commercial Investment Solutions",
    img: project1,
    subtitle:
      "We assist investors in acquiring office spaces, high-street retail units, SCO plots, and income-generating commercial assets across high-demand locations.",
  },
  {
    title: "Pre-Launch Investment Opportunity",
    img: service1,
    subtitle:
      "Pre-launch investments are our core expertise & the foundation of wealth creation. Our philosophy — enter early, grow strategically, & exit profitably.",
  },
  {
    title: "Plotted Development Advisory",
    img: carousel1,
    subtitle:
      "We offer advisory in strategically located plotted developments and land investments positioned in emerging growth corridors.",
  },
  {
    title: "Second Home & Holiday Investments",
    img: service2,
    subtitle:
      "We assist clients in acquiring luxury holiday homes, weekend villas, and resort-style residences in high-demand lifestyle destinations.",
  },
  {
    title: "Pan-India Developer Network Access",
    img: service3,
    subtitle:
      "Clients benefit from early launch information, exclusive inventory access, competitive pricing advantages, and verified project documentation.",
  },
];

const Services = () => {
  return (
    <section className="bg-gray-100 py-12 px-4 md:px-10">
      <div className="text-center px-4 md:px-10 py-10">
        <span className="bg-yellow-600 text-white px-4 py-2 rounded text-[10px] sm:text-xs md:text-sm">
           Strategic Real Estate Solutions Across India
        </span>

        <h2 className="text-3xl md:text-4xl font-semibold mt-4">
          Our <span className="text-yellow-600">Services</span>
        </h2>
        <div className="w-14 h-1 bg-yellow-600 mx-auto mt-3 mb-10"></div>

        <p className="text-gray-600 max-w-3xl mx-auto mt-3 text-sm md:text-base">
          At Propessence Realty Pvt. Ltd., we provide research-driven,
          investment-focused real estate advisory designed to help clients build
          long-term wealth through smart property decisions.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-56 object-cover py-4 px-4"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {service.title}
              </h3>
            </div>

            <div className="p-2">
              <p className="text-lg  text-gray-500">{service.subtitle}</p>
            </div>
            {/* Button */}
            <div className="mt-6 py-4 mx-4 flex justify-center md:justify-start">
              <button className="bg-yellow-600 text-white px-6 py-3 rounded-md shadow-md hover:bg-yellow-400 transition flex items-center gap-2">
                <FaPhone />
                ENQUIRY NOW
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-8 ">
        <Link to="/services" className="bg-yellow-600 text-white px-6 py-3 rounded-md hover:bg-yellow-700 transition">
          VIEW ALL SERVICES →
        </Link>
      </div>
    </section>
  );
};

export default Services;
