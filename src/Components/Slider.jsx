import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import banner4 from "../assets/banner4.png";
import banner5 from "../assets/banner5.png";

export default function Slider() {
  const slides = [
    {
      img: banner1,
      subtitle: "Never Seen Luxury Before ",
      title: "IRISH PLATINUM",
      description:
        "3 & 4 BHK Premium Residences 11 Ft Ceiling | 8 Ft Balcony  | All-Weather Pool & Sports Area",
      price: "",
    },
    {
      img: banner2,
      subtitle: "Live Where Devotion  Meets Comfort",
      title: "SHRI DIVINE VASUNDHRA",
      description: "Direct View of Shri Radha  Rani Mandir",
      price: " Starting ₹1.30 Cr*",
    },
    {
      img: banner3,
      subtitle: "Ultra Luxury Living Greater Noida West",
      title: "IRISH PLATINUM",
      description:
        "Only 4 Iconic Tower | 29 Floors 11Ft Celling Height | Mivan Construction | No EMI",
      price: "",
    },
    {
      img: banner4,
      subtitle: "Your Spritiual Address of Luxury",
      title: "SHRI DIVINE VASUNDHRA",
      description:
        "Premium 2 & 3 BHK Villas in BArsana 36 Acres | 341 Exclusive Villas",
      price: "",
    },
    {
      img: banner5,
      subtitle: "Invest in Peace & Prosperity",
      title: "SHRI DIVINE VASUNDHRA",
      description: "Gated  Community | 70% Green Area  High Growth Location",
      price: "",
    },
  ];

  return (
    <div className="w-full h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={slide.img}
                alt="slider"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/50"></div>
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                <p className="bg-white/80 text-black px-4 py-1 rounded text-xs sm:text-sm mb-4">
                  {slide.subtitle}
                </p>

                <h2 className="text-xl sm:text-3xl md:text-5xl font-bold text-white">
                  {slide.title}
                </h2>

                <p className="text-sm sm:text-lg text-gray-200 mt-3">
                  {slide.description}
                </p>

                <p className="text-sm sm:text-lg text-white mt-1">
                  {slide.price}
                </p>

                <button className="mt-5 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded font-medium">
                  Enquire Now »
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}



// // Slider.jsx
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-fade";

// // Import your images
// import banner1 from "../assets/banner1.png";
// import banner2 from "../assets/banner2.png";
// import banner3 from "../assets/banner3.png";
// import banner4 from "../assets/banner4.png";
// import banner5 from "../assets/banner5.png";

// export default function Slider() {
//   const slides = [
//     {
//       img: banner1,
//       subtitle: "Never Seen Luxury Before",
//       title: "IRISH PLATINUM",
//       description:
//         "3 & 4 BHK Premium Residences | 11 Ft Ceiling | 8 Ft Balcony | All-Weather Pool & Sports Arena",
//       price: "",
//     },
//     {
//       img: banner2,
//       subtitle: "Live Where Devotion Meets Comfort",
//       title: "SHRI DIVINE VASUNDHRA",
//       description: "Direct View of Shri Radha Rani Mandir",
//       price: "Starting ₹1.30 Cr*",
//     },
//     {
//       img: banner3,
//       subtitle: "Ultra Luxury Living Greater Noida West",
//       title: "IRISH PLATINUM",
//       description:
//         "Only 4 Iconic Towers | 29 Floors | 11 Ft Ceiling Height | Mivan Construction | No EMI",
//       price: "",
//     },
//     {
//       img: banner4,
//       subtitle: "Your Spiritual Address of Luxury",
//       title: "SHRI DIVINE VASUNDHRA",
//       description:
//         "Premium 2 & 3 BHK Villas in Barsana | 36 Acres | 341 Exclusive Villas",
//       price: "",
//     },
//     {
//       img: banner5,
//       subtitle: "Invest in Peace & Prosperity",
//       title: "SHRI DIVINE VASUNDHRA",
//       description: "Gated Community | 70% Green Area | High Growth Location",
//       price: "",
//     },
//   ];

//   return (
//     <div className="w-full h-screen overflow-hidden">
//       <Swiper
//         modules={[Autoplay, EffectFade]}
//         effect="fade"
//         autoplay={{ delay: 3500, disableOnInteraction: false }}
//         loop={true}
//         className="w-full h-full"
//       >
//         {slides.map((slide, index) => (
//           <SwiperSlide key={index}>
//             <div className="relative w-full h-full">
//               {/* Background Image */}
//               <img
//                 src={slide.img}
//                 alt="slider"
//                 className="w-full h-full object-cover"
//               />

//               {/* Dark Overlay */}
//               <div className="absolute inset-0 bg-black/60"></div>

//               {/* Content */}
//               <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
//                 {/* Subtitle */}
//                 <p className="bg-white/90 text-black px-4 py-1 rounded text-xs sm:text-sm mb-5 tracking-wide">
//                   {slide.subtitle}
//                 </p>

//                 {/* Title */}
//                 <h2 className="text-3xl sm:text-5xl md:text-7xl font-serif font-semibold text-white tracking-wide">
//                   {slide.title}
//                 </h2>

//                 {/* Description */}
//                 <p className="text-sm sm:text-lg md:text-xl text-gray-200 mt-4 max-w-3xl leading-relaxed">
//                   {slide.description}
//                 </p>

//                 {/* Price */}
//                 {slide.price && (
//                   <p className="text-lg text-white mt-2 font-medium">
//                     {slide.price}
//                   </p>
//                 )}

//                 {/* Button */}
//                 <button className="mt-6 bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-md font-semibold tracking-wide transition-all duration-300 hover:scale-105">
//                   SCHEDULE A SITE VISIT »
//                 </button>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }
