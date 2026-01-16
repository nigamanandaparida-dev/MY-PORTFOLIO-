import React from "react";
import { motion } from "framer-motion";
import { FaPlay, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
const Project = () => {
  const projects = [
    {
      title: "Text To Image Generate App",
      desc: "This app convert your text to image in few seconds in one click.",
      tech: ["REACT.JS", "NODE.JS", "MONGODB"],
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio to showcase my design and coding projects.",
      tech: ["REACT.JS", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Weather App",
      desc: "Responsive app showing real-time weather data using API integration.",
      tech: ["HTML", "CSS", "API"],
    },
  ];
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-[#3b0a1a] via-[#5a0f2a] to-[#3b0a1a] text-white overflow-hidden py-20 px-6">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-4xl md:text-5xl font-bold mb-4 tracking-widest text-red-400 "
        >
          MY WORK
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-gray-300 max-w-2xl mx-auto mb-14"
        >
          A showcase of my recent projects demonstrating expertise in full-stack
          development, modern frameworks, and creative problem-solving.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 
                       shadow-[0_0_40px_rgba(255,0,90,0.15)] 
                       hover:shadow-[0_0_60px_rgba(255,0,120,0.35)]
                       transition-all duration-500"
            >
              {/* Image */}
              <div className="relative m-4 rounded-xl overflow-hidden">
                {/* Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md 
                                flex items-center justify-center"
                  >
                    <FaPlay className="text-white text-xl ml-1" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 pb-6">
                <h3 className="text-xl font-semibold text-pink-400 mb-2">
                  {p.title}
                </h3>

                <p className="text-gray-300 text-sm mb-4">{p.desc}</p>

                {/* Tech Stack */}
                <div className="flex gap-2 flex-wrap mb-5">
                  {p.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full 
                               bg-pink-500/10 text-pink-300 
                               border border-pink-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    className="flex items-center gap-2 px-4 py-2 text-sm 
                                   rounded-full bg-pink-600 
                                   hover:bg-pink-700 transition text-white hover:shadow-[0_0_60px_rgba(255,0,160,0.55)]"
                  >
                    <FaGithub />
                    GitHub
                  </button>

                  <button
                    className="flex items-center gap-2 px-4 py-2 text-sm 
                                   rounded-full border border-pink-500 
                                   text-pink-400 
                                   hover:bg-pink-500 hover:text-white transition hover:shadow-[0_0_60px_rgba(255,0,160,0.55)]"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Project;
