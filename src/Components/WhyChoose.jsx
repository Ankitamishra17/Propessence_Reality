const features = [
  {
    title: "Customer-Focused",
    desc: "We place our clients at the center of every decision, ensuring guidance aligned with their goals. From consultation to final possession, we prioritize transparency, responsiveness, and long-term relationship building.",
  },
  {
    title: "Sustainable Living",
    desc: "We encourage developments that promote eco-conscious design, efficient resource usage, and future-ready infrastructure. Sustainable communities enhance quality of life and long-term value.",
  },
  {
    title: "Complete Property Solutions",
    desc: "Our advisory covers every stage of the real estate journey — from property selection and verification to negotiation and exit planning.",
  },
  {
    title: "Superior Construction",
    desc: "We recommend projects built with high-quality materials, modern engineering standards, and thoughtful architectural planning. Strong construction quality ensures durability, safety, and lasting asset value.",
  },
  {
    title: "On-Time Delivery",
    desc: "Timely project delivery protects both financial planning and investment returns. We prioritize developers with strong track records of meeting committed timelines and maintaining construction progress discipline.",
  },
  {
    title: "Trusted Brand",
    desc: "Our reputation is built on research-driven advisory, ethical practices, and consistent client satisfaction. Trust is not claimed — it is earned through performance and professionalism.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-white py-10 sm:py-14 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
          Why Choose{" "}
          <span className="text-yellow-600">Propessence Realty Pvt. Ltd.?</span>
        </h4>
        <div className="w-12 sm:w-16 h-1 bg-yellow-600 mx-auto mb-8 sm:mb-10" />

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 ml-8 mr-8 ">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 hover:shadow-2xl shadow-gray-400 transition duration-300"
            >
              <h3 className="text-lg sm:text-xl text-black font-semibold mb-2 sm:mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
