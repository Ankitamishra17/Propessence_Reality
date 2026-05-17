import about from "../assets/about.jpg";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-2 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <div className="relative w-[90%] sm:w-[80%] md:w-[70%] lg:w-full max-w-[600px]">
            <div className="absolute -top-6 -left-6 w-full h-full bg-yellow-600 rounded-2xl"></div>

            <img
              src={about}
              alt="about"
              className="relative w-full h-full border border-yellow-600 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        <div className="w-full lg:w-1/2  ml-8 text-center lg:text-left">
          <p className="inline-block bg-gray-100 text-gray-600 text-sm px-4 py-1 rounded-full mb-4">
            Where Luxury Meets Investment
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight mb-6">
            PROPESSENCE <br /> REALTY PVT. LTD.
          </h2>

          <p className="text-lg text-gray-700 mb-4">
            Build Assets. Create Wealth. Secure Generations.
          </p>

          <p className="text-gray-500 leading-relaxed mb-8">
            Propessence Realty Pvt. Ltd. is a Pan-India real estate investment
            advisory firm specializing in premium residential, commercial,
            plotted developments, and high-potential pre-launch opportunities.
            <br />
            We don’t just sell property — we build wealth.
          </p>

          <div className="flex  gap-4 justify-center lg:justify-start sm:grid-cols-1 md:grid-cols-2t">
            <Link
              to="/about"
              className="bg-yellow-600 text-white sm:text-sm px-6 py-3 rounded-md hover:bg-yellow-700 transition duration-300"
            >
              » READ MORE
            </Link>

            <button className="border border-yellow-600 text-[#D6B85A] px-6 py-3 rounded-md hover:bg-yellow-600 hover:text-white transition duration-300">
              CONTACT US
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
