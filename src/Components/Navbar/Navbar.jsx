import React, { useState, useEffect } from "react";
import { RiCloseLine, RiMenu2Line } from "react-icons/ri";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navBg, setNavBg] = useState(false);
  const [activeLink, setActiveLink] = useState("#Home");

  // Navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setNavBg(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", link: "#Home" },
    { name: "About", link: "#About" },
    { name: "Experience", link: "#Experience" },
    { name: "Projects", link: "#Projects" },
    { name: "Contact", link: "#Contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 px-6 md:px-20 py-4 flex justify-between items-center transition-all duration-300 ${
        navBg
          ? "bg-[#0d1b2a] bg-opacity-90 backdrop-blur-md shadow-lg"
          : "bg-[#0d1b2a]"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer">
        <div className="bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full shadow-lg">
          MU
        </div>
        <span className="text-xl font-bold tracking-wide text-white">
          Muhammad Usman
        </span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-semibold">
        {navLinks.map((item, index) => (
          <li key={index}>
            <a
              href={item.link}
              onClick={() => setActiveLink(item.link)}
              className={`transition-colors duration-300 ${
                activeLink === item.link
                  ? "text-[#00B4D8]"
                  : "text-white hover:text-[#00B4D8]"
              }`}
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Icon */}
      <div className="md:hidden cursor-pointer z-[9999]">
        {menuOpen ? (
          <RiCloseLine
            size={30}
            color="#00B4D8"
            onClick={() => setMenuOpen(false)}
            className="transition-transform duration-300"
          />
        ) : (
          <RiMenu2Line
            size={30}
            color="#00B4D8"
            onClick={() => setMenuOpen(true)}
            className="transition-transform duration-300"
          />
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute top-0 right-0 h-screen w-2/3 bg-[#0d1b2a] bg-opacity-95 backdrop-blur-md p-8 flex flex-col gap-6 transform transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ zIndex: 9998 }}
      >
        {navLinks.map((item, index) => (
          <a
            key={index}
            href={item.link}
            onClick={() => {
              setMenuOpen(false);
              setActiveLink(item.link);
            }}
            className={`text-lg font-medium transition-colors duration-300 ${
              activeLink === item.link
                ? "text-[#00B4D8]"
                : "text-white hover:text-[#00B4D8]"
            }`}
          >
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
