import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaCss3,
  FaHtml5,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skillsData = [
  {
    name: "JavaScript",
    icon: <FaJsSquare className="text-yellow-400" />,
    level: 90,
  },
  { name: "React", icon: <FaReact className="text-cyan-400" />, level: 85 },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-teal-400" />,
    level: 80,
  },
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" />, level: 95 },
  { name: "CSS", icon: <FaCss3 className="text-blue-600" />, level: 90 },
  {
    name: "Bootstrap",
    icon: <FaBootstrap className="text-purple-600" />,
    level: 75,
  },
];

const SkillBar = ({ name, icon, level }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div id="Experience" className="mb-20 w-full max-w-md" ref={ref}>
      <div className="flex items-center mb-2">
        <span className="text-3xl mr-3">{icon}</span>
        <span className="font-semibold text-white text-lg">{name}</span>
        <span className="ml-auto text-sm text-gray-300">{level}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-3">
        <motion.div
          className="bg-[#3b82f6] h-3 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section
      id="Skills"
      className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white px-8 md:px-20 py-12"
    >
      <h2 className="text-4xl font-bold mb-10 text-[#3b82f6] text-center">
        My Skills
      </h2>
      <div className="flex flex-wrap justify-center gap-10">
        {skillsData.map((skill) => (
          <SkillBar key={skill.name} {...skill} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
