import React from "react";
import { motion } from "framer-motion";
import logo from '../assets/logo.jpg'
const About = () => {
  return (
    <div>
      <div className="relative min-h-screen bg-gradient-to-br from-[#5a0f2a] via-[#3b0a1a] to-[#5a0f2a] text-white overflow-hidden flex items-center">
        {/* GLOW BACKGROUND */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-pink-900/30 rounded-full blur-[200px]" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-red-700/30 rounded-full blur-[200px]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
          {/* LEFT TEXT */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-red-400 text-xl tracking-widest mb-6">
              ABOUT ME
            </h2>

            <p className="text-gray-200 leading-relaxed mb-6">
              Hi! I’m NIGAMANDA PARIDA, a passionate and creative FULLSTACK 
              Developer and UI/UX Designer based in INDIA.
            </p>

            <p className="text-gray-300 leading-relaxed mb-6">
              I’m currently a Third-year computer science student, where I’ve
              developed a strong interest in designing intuitive and visually
              appealing user interfaces that bring ideas to life on the web.
            </p>

            <p className="text-gray-300 leading-relaxed mb-8">
              I’m particularly focused on modern web design, responsive layouts,
              and interactive user experiences that blend beauty with
              functionality.
            </p>

            <p className="text-gray-200 mb-4">
              Right now, I’m improving my skills in:
            </p>

            <ul className="space-y-3 text-gray-300">
              <li>
                <span className="text-red-400">#</span> AI and Machine Learning for
                add new features in my creations.
              </li>
              <li>
                <span className="text-red-400">#</span> REACT
                JS, JavaScript, EXPRESS JS, MONGODB and Tailwind CSS for fullstack
                development.
              </li>
              <li>
                <span className="text-red-400">#</span> Creating personal
                projects and exploring new web technologies to expand my
                portfolio.
              </li>
            </ul>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative bg-white rounded-full  shadow-2xl">
              <img
                src={logo}
                alt="anime"
                className="rounded-full w-full max-w-[260px]"
              />
            </div>

            {/* DARK TAG BELOW IMAGE */}
            <div className="absolute -bottom-8 right-10 bg-black/70 px-6 py-2 rounded-full text-sm">
              FullStack Developer
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
