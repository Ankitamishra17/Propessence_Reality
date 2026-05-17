

import contact from "../assets/contact.webp";
import { FaPhone } from "react-icons/fa6";

export default function Contact() {
  return (
    <section className="bg-yellow-600 py-10 md:py-14">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                      flex flex-col-reverse md:flex-row 
                      items-center gap-8"
      >
      
        <div className="text-center md:text-left max-w-xl">
          <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug">
            Start Your Wealth Creation Journey Today
          </h3>

          <p className="text-white mt-4 text-sm sm:text-base leading-relaxed">
            The right investment at the right time can transform your financial
            future. Let our experts help you identify high-potential real estate
            opportunities tailored to your goals.
          </p>

         
          <div className="mt-6 flex justify-center md:justify-start">
            <button className="bg-white text-gray-700 px-6 py-3 rounded-md shadow-md hover:bg-yellow-100 transition flex items-center gap-2">
              <FaPhone />
              CONTACT US
            </button>
          </div>
        </div>

       
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={contact}
            alt="contact"
            className="w-[250px] sm:w-[300px] md:w-[400px] lg:w-[450px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
