import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import logo from "../assets/logo.png";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const textColor = isHome
    ? scrolled
      ? "text-white "
      : "text-white"
    : "text-yellow-600";

  return (
    <>
      <div className="md:hidden bg-yellow-600 text-white flex justify-center gap-5 py-2 text-sm">
        <FaFacebookF />
        <FaInstagram />
        <FaYoutube />
        <IoLogoWhatsapp />
      </div>

      {/*  NAVBAR */}
      <nav
        className={`w-full z-50 transition-all duration-300
        ${
          isHome
            ? scrolled
              ? "fixed top-0 bg-[#333] py-4 shadow-lg"
              : "absolute top-0 bg-transparent py-5"
            : "relative bg-white py-4 shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center px-6">
          {/* LOGO */}
          <img
            src={logo}
            alt="logo"
            className={`transition-all duration-300  mt-4
            ${isHome && scrolled ? "w-[80px]" : "w-[80px]"}`}
          />

          {/* DESKTOP */}
          <div
            className={`ml-auto hidden md:flex space-x-6 font-medium ${textColor}`}
          >
            <Link to="/">HOME</Link>
            <Link to="/about">ABOUT US</Link>
            <Link to="/services">OUR SERVICES</Link>
            <Link to="/projects">OUR PROJECTS</Link>
            <Link to="/blog">BLOG</Link>
            <Link to="/contacts">CONTACT US</Link>
          </div>

          {/* DESKTOP ICONS */}
          <div className={`hidden md:flex space-x-4 text-lg ml-6 ${textColor}`}>
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <IoLogoWhatsapp />
          </div>

          {/*  HAMBURGER */}
          <div
            className={`ml-auto md:hidden text-3xl cursor-pointer ${textColor}`}
            onClick={() => setMenuOpen(true)}
          >
            <HiMenu />
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 w-[75%] h-full bg-white z-50 shadow-lg transform transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-5 border-b">
          <HiX
            className="text-2xl cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        {/* LINKS */}
        <div className="flex flex-col p-6 space-y-5 text-gray-800 font-medium">
          <Link onClick={() => setMenuOpen(false)} to="/">
            HOME
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/about">
            ABOUT US
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/services">
            OUR SERVICES
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/projects">
            OUR PROJECTS
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/blog">
            BLOG
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/contacts">
            CONTACT US
          </Link>
        </div>
      </div>

      {/* BACKDROP */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}
