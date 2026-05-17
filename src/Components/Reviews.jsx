// import React, { useState, useEffect } from "react";
// import image from "../assets/image.png";
// import { FaStar } from "react-icons/fa";

// const reviews = [
//   {
//     id: 1,
//     name: "Rajesh Mehra",
//     rating: 5,
//     comment:
//       "Propessence helped me invest at the right time. Highly recommended!",
//     avatar: image,
//   },
//   {
//     id: 2,
//     name: "Neha Sharma",
//     rating: 4,
//     comment:
//       "Great experience for first-time buyers. Smooth and transparent process.",
//     avatar: image,
//   },
//   {
//     id: 3,
//     name: "Amit Sharma",
//     rating: 3,
//     comment: "Good product but could be cheaper.",
//     avatar: image,
//   },
// ];

// export default function Reviews() {
//   const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

//   // Auto slide
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentReviewIndex((prev) =>
//         prev === reviews.length - 1 ? 0 : prev + 1,
//       );
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   const currentReview = reviews[currentReviewIndex];

//   return (
//     <section className="py-10 md:py-14 bg-gray-100">
//       <div className="max-w-4xl mx-auto px-4">
//         {/* Heading */}
//         <h2 className="text-2xl sm:text-3xl md:text-4xl text-center font-bold">
//           Recent <span className="text-yellow-600">Reviews</span>
//         </h2>

//         <div className="w-12 sm:w-16 h-1 bg-yellow-600 mx-auto mt-3 mb-8"></div>

//         {/* Card */}
//         <div className="bg-white shadow-xl rounded-xl p-6 sm:p-8 text-center">
//           {/* Avatar */}
//           <img
//             src={currentReview.avatar}
//             alt={currentReview.name}
//             className="w-16 h-16 mx-auto rounded-full object-cover border mb-4"
//           />

//           {/* Stars */}
//           <div className="flex justify-center mb-3">
//             {[...Array(5)].map((_, i) => (
//               <FaStar
//                 key={i}
//                 className={`text-lg ${
//                   i < currentReview.rating ? "text-yellow-500" : "text-gray-300"
//                 }`}
//               />
//             ))}
//           </div>

//           {/* Name */}
//           <h3 className="text-lg font-semibold text-gray-800">
//             {currentReview.name}
//           </h3>

//           {/* Comment */}
//           <p className="text-gray-600 italic mt-3 text-sm sm:text-base">
//             "{currentReview.comment}"
//           </p>

//           {/* Buttons */}
//           <div className="flex justify-center gap-4 mt-6">
//             <button
//               onClick={() =>
//                 setCurrentReviewIndex((prev) =>
//                   prev === 0 ? reviews.length - 1 : prev - 1,
//                 )
//               }
//               className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
//             >
//               Prev
//             </button>

//             <button
//               onClick={() =>
//                 setCurrentReviewIndex((prev) =>
//                   prev === reviews.length - 1 ? 0 : prev + 1,
//                 )
//               }
//               className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState, useEffect } from "react";
import image from "../assets/image.png";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Rajesh Mehra",
    role: "Investor",
    rating: 5,
    comment:
      "Propessence helped me invest in a pre-launch project at the right time and price. Highly recommended!",
    avatar: image,
  },
  {
    id: 2,
    name: "Neha Sharma",
    role: "First-Time Homebuyer",
    rating: 5,
    comment:
      "As a first-time buyer, I was confused. The team guided me step-by-step. Very smooth experience.",
    avatar: image,
  },
  {
    id: 3,
    name: "Amit Sharma",
    role: "Client",
    rating: 4,
    comment: "Good service but pricing could be better.",
    avatar: image,
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = reviews[index];

  return (
    <section className="py-14 bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold">
          Recent <span className="text-yellow-600">Reviews</span>
        </h2>

        <div className="w-14 h-1 bg-yellow-600 mx-auto mt-3 mb-10"></div>

       
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          
          <img
            src={current.avatar}
            alt={current.name}
            className="w-20 h-20 mx-auto rounded-full object-cover mb-4"
          />

      
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`mx-1 ${
                  i < current.rating ? "text-yellow-500" : "text-gray-300"
                }`}
              />
            ))}
          </div>

      
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            {current.comment}
          </p>

         
          <h4 className="mt-6 font-semibold text-gray-800">
            {current.name}{" "}
            <span className="text-gray-500 text-sm font-normal">
              - {current.role}
            </span>
          </h4>

          
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full transition ${
                  i === index ? "bg-black" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
