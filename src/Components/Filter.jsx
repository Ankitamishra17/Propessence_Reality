import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function Filter() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggle = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <div className="bg-white shadow-lg rounded-xl p-4 flex flex-col lg:flex-row gap-4 items-center">
        
        <div className="relative w-full">
          <button
            onClick={() => toggle("type")}
            className="w-full flex justify-between items-center border rounded-md px-4 py-3 text-gray-600"
          >
            TRANSACTION TYPE
            <FaChevronDown />
          </button>

          {openDropdown === "type" && (
            <div className="absolute w-full bg-white shadow-md mt-2 rounded-md z-50">
              {["Buy", "Invest", "Lease", "Pre-Launch"].map((item) => (
                <p
                  key={item}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {item}
                </p>
              ))}
            </div>
          )}
        </div>

      
        <div className="relative w-full">
          <button
            onClick={() => toggle("location")}
            className="w-full flex justify-between items-center border rounded-md px-4 py-3 text-gray-600"
          >
            SELECT LOCATION
            <FaChevronDown />
          </button>

          {openDropdown === "location" && (
            <div className="absolute w-full bg-white shadow-md mt-2 rounded-md z-50">
              {["Ghaziabad", "Greater Noida", "Noida"].map((item) => (
                <p
                  key={item}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {item}
                </p>
              ))}
            </div>
          )}
        </div>

       
        <div className="relative w-full">
          <button
            onClick={() => toggle("category")}
            className="w-full flex justify-between items-center border rounded-md px-4 py-3 text-gray-600"
          >
            PROPERTY CATEGORY
            <FaChevronDown />
          </button>

          {openDropdown === "category" && (
            <div className="absolute w-full bg-white shadow-md mt-2 rounded-md z-50">
              {[
                "Commercial",
                "Office Space",
                "Plotted Development",
                "Ready to Move",
                "Residential",
                "Retail",
                "Under Construction",
              ].map((item) => (
                <p
                  key={item}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {item}
                </p>
              ))}
            </div>
          )}
        </div>

       
        <button className="bg-yellow-600 text-white px-8 py-3 rounded-md w-full lg:w-auto">
          FILTER
        </button>
      </div>
    </div>
  );
}
