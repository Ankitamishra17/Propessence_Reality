import Slider from "../Components/Slider";
import Navbar from "../Components/Navbar";
import Filter from "../Components/Filter";
import Card from "../Components/Card";
import About from "../Components/About";
import WhyChoose from "../Components/WhyChoose";
import Project from "../Components/Project";
import Contact from "../Components/Contact";
import Services from "../Components/Services";
import Blog from "../Components/Blog";
import Reviews from "../Components/Reviews";
import Form from "../Components/Form";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Slider />
      <Filter />
      <Card />
      <About />
      <Services/>
      <WhyChoose />
      <Project />
      <Contact />
      <Blog />
      <Reviews />
      <Form/>
      <Footer />
    </>
  );
}
