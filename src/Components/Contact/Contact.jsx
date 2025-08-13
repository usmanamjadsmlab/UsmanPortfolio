import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import emailjs from "emailjs-com";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_oadfizx",
        "template_y4z6nvj",
        e.target,
        "-6Vq8B6-AS_qy3lrq"
      )
      .then(
        (result) => {
          console.log(result.text);
          toast.success("Message sent successfully!"); // Success toast
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          toast.error("Failed to send message, please try again."); // Error toast
        }
      );
  };

  return (
    <>
      <motion.section
        id="Contact"
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white px-8 md:px-20 py-28 flex flex-col md:flex-row items-center md:items-start gap-12"
      >
        {/* Left side */}
        <div className="md:w-1/2 space-y-8">
          <h2 className="text-4xl font-bold text-[#60a5fa]">Contact Me</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            I’m a Frontend Developer passionate about building interactive,
            responsive, and user-friendly web applications. Feel free to reach
            out to me for collaborations or inquiries.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-[#60a5fa] text-xl" />
              <span className="text-gray-300">+92 328 4210047</span>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-[#60a5fa] text-xl" />
              <span className="text-gray-300">usmanamjadsmlab@gmail.com</span>
            </div>
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-[#60a5fa] text-xl" />
              <span className="text-gray-300">Lahore, Pakistan</span>
            </div>
          </div>
        </div>

        {/* Right side - Contact form */}
        <form
          onSubmit={sendEmail}
          className="md:w-1/2 bg-[#0c0e19] p-8 rounded-2xl shadow-lg shadow-slate-900 w-full max-w-lg"
        >
          <div className="flex gap-4 mb-6">
            <input
              type="text"
              name="user_name"
              placeholder="Name"
              className="flex-1 p-3 rounded-lg bg-[#1e293b] border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-[#60a5fa]"
              required
            />
            <input
              type="email"
              name="user_email"
              placeholder="Email"
              className="flex-1 p-3 rounded-lg bg-[#1e293b] border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-[#60a5fa]"
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full p-3 mb-6 rounded-lg bg-[#1e293b] border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-[#60a5fa]"
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            className="w-full p-3 mb-6 rounded-lg bg-[#1e293b] border border-gray-600 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-[#60a5fa]"
            required
          />
          <button
            type="submit"
            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] transition duration-300 text-white font-semibold py-3 rounded-full shadow-lg"
          >
            Send
          </button>
        </form>
      </motion.section>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default Contact;
