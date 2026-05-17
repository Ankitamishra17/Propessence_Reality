import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import OurServices from "./pages/OurServices.jsx";
import OurProjects from "./pages/OurProjects.jsx";
import Blog from "./pages/Blog.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/services" element={<OurServices/>} />
      <Route path="/projects" element={<OurProjects/>}/>
      <Route path="/blog" element={<Blog/>}/>
      <Route path="/contacts" element={<ContactUs/>}/>
    </Routes>
  );
}
