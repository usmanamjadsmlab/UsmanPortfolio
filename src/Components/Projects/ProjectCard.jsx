import React from "react";

const ProjectCard = ({ title, main, imgSrc }) => {
  return (
    <div className="p-4 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl">
      {imgSrc && (
        <img
          className="p-4 rounded-xl object-cover h-48 w-full"
          src={imgSrc}
          alt={`${title} project screenshot`}
        />
      )}
      <h3 className="px-4 text-xl md:text-2xl font-bold leading-normal text-white">
        {title}
      </h3>
      <p className="px-4 text-sm md:text-md leading-relaxed text-gray-300 py-2">
        {main}
      </p>
      <div className="mt-4 p-2 md:p-4 flex gap-4">
        <button className="flex-grow text-white py-2 px-4 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Demo
        </button>
        <button className="flex-grow text-white py-2 px-4 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Source Code
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
