import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ProjectCard from "./ProjectCard";

import ChatgptImg from "../../assets/ChatGPT.png";
import SpotifyImg from "../../assets/Spotify.png";

const projectList = [
  {
    title: "Chatbot",
    main: "An AI-powered chatbot built with React and OpenAI API, capable of dynamic conversations and smart responses.",
    imgSrc: ChatgptImg,
  },
  {
    title: "Spotify UI Clone",
    main: "A modern Spotify UI clone featuring music player interface, playlists, and responsive design built with React and Tailwind CSS.",
    imgSrc: SpotifyImg,
  },
  {
    title: "Chatbot",
    main: "An AI-powered chatbot built with React and OpenAI API, capable of dynamic conversations and smart responses.",
    imgSrc: ChatgptImg,
  },
];

const AnimatedProjectCard = ({ title, main, imgSrc }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full sm:w-[300px]"
    >
      <ProjectCard title={title} main={main} imgSrc={imgSrc} />
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section
      id="Projects"
      className="p-10 md:p-24 text-white bg-gradient-to-br from-[#0f172a] to-[#1e293b]"
    >
      <h1 className="text-3xl md:text-5xl font-bold mb-12 text-center text-[#3b82f6]">
        Projects
      </h1>
      <div className="flex flex-wrap justify-center gap-8 px-0 md:px-32">
        {projectList.map(({ title, main, imgSrc }) => (
          <AnimatedProjectCard
            key={title}
            title={title}
            main={main}
            imgSrc={imgSrc}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
