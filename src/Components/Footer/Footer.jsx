import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Footer = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: "easeOut" }}
      className="bg-[#0f172a] text-white py-12 px-8 md:px-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Our Mission */}
        <div className="md:w-1/3 space-y-4">
          <h3 className="text-2xl font-bold text-[#60a5fa] mb-4">
            Our Mission
          </h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Deliver high-quality web solutions</li>
            <li>Focus on user-friendly designs</li>
            <li>Keep up with latest technologies</li>
            <li>Provide excellent customer support</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="md:w-1/3 space-y-4">
          <h3 className="text-2xl font-bold text-[#60a5fa] mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#About" className="hover:text-[#3b82f6] transition">
                About
              </a>
            </li>
            <li>
              <a href="#Projects" className="hover:text-[#3b82f6] transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#Experience" className="hover:text-[#3b82f6] transition">
                Experience
              </a>
            </li>
            <li>
              <a href="#Contact" className="hover:text-[#3b82f6] transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="md:w-1/3 space-y-6">
          <h3 className="text-2xl font-bold text-[#60a5fa] mb-4">Contact</h3>
          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-[#60a5fa] text-xl" />
            <span className="text-gray-300">+92 300 1234567</span>
          </div>
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-[#60a5fa] text-xl" />
            <span className="text-gray-300">usman@example.com</span>
          </div>
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-[#60a5fa] text-xl" />
            <span className="text-gray-300">Lahore, Pakistan</span>
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 mt-12 text-sm">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;
