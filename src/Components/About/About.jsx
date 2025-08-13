import React from "react";
import { motion } from "framer-motion";
import devImg from "../../assets/devIllustration.jpg";

const About = () => {
  return (
    <section
      id="About"
      className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-12"
    >
      {/* Left: Image Section */}
      <motion.div
        className="md:w-1/2 flex justify-center mb-10 md:mb-0"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src={devImg}
          alt="Frontend Developer"
          className="w-72 md:w-96 rounded-3xl shadow-2xl border-4 border-[#60a5fa] object-cover"
        />
      </motion.div>

      {/* Right: Text Content */}
      <motion.div
        className="md:w-1/2 space-y-6 text-center md:text-left"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#60a5fa]">
          About Me
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          I'm a passionate{" "}
          <span className="text-[#60a5fa] font-semibold">
            Frontend Developer
          </span>{" "}
          dedicated to building modern, responsive, and user-friendly web
          applications. I love crafting clean UIs, smooth animations, and
          pixel-perfect designs using React, Tailwind CSS, and JavaScript.
        </p>
        <p className="text-gray-400 text-base leading-relaxed">
          My focus is on delivering seamless user experiences with attention to
          performance, accessibility, and aesthetics. I keep learning new tools
          and technologies to stay ahead in the rapidly evolving frontend
          ecosystem.
        </p>

        <motion.a
          href="#Contact"
          className="inline-block bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Navigate to contact section"
        >
          Let's Connect
        </motion.a>
      </motion.div>
    </section>
  );
};

export default About;
