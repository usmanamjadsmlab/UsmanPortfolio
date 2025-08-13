import React from "react";
import devImg from "../../assets/devIllustration.jpg";
import { motion } from "framer-motion";
import TextChange from "../TextChange";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5"; // Added arrow icon

const Home = () => {
  return (
    <section
      id="Home"
      className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-20"
    >
      {/* Left Content */}
      <div className="md:w-1/2 space-y-5 text-center md:text-left">
        <motion.h1
          className="text-4xl md:text-6xl font-bold leading-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi, I'm{" "}
          <span className="text-[#60a5fa]">
            <TextChange />
          </span>
        </motion.h1>

        <motion.h2
          className="text-lg md:text-2xl font-medium text-gray-300"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Frontend Developer
        </motion.h2>

        <motion.p
          className="text-sm md:text-lg text-gray-400 max-w-lg mx-auto md:mx-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          I build modern, responsive, and user-friendly web applications using
          React, Tailwind CSS, and JavaScript. Passionate about crafting clean
          UI and smooth user experiences.
        </motion.p>

        {/* Social Icons */}
        <motion.div
          className="flex justify-center md:justify-start gap-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            href="https://www.linkedin.com/in/usmanamjadofficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/10 rounded-full hover:bg-[#0A66C2] hover:text-white transition-all duration-300 shadow-md"
          >
            <FaLinkedinIn size={20} />
          </a>
          <a
            href="https://github.com/usmanamjadsmlab"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/10 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 shadow-md"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://wa.me/923284210047"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/10 rounded-full hover:bg-green-500 hover:text-white transition-all duration-300 shadow-md"
          >
            <FaWhatsapp size={20} />
          </a>
        </motion.div>

        {/* Hire Me Button */}
        <motion.a
          href="#Contact"
          className="inline-flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Hire Me
          <IoArrowForward
            className="transition-transform duration-300 group-hover:translate-x-1"
            size={20}
          />
        </motion.a>
      </div>

      {/* Right Image */}
      <motion.div
        className="mt-10 md:mt-0 md:w-1/2 flex justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <img
          src={devImg}
          alt="Frontend Developer"
          className="w-72 md:w-96 rounded-2xl shadow-2xl border-4 border-[#60a5fa] object-cover"
        />
      </motion.div>
    </section>
  );
};

export default Home;
