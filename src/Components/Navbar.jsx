import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram ,FaMapMarkerAlt} from "react-icons/fa";
import logo from '../assets/logo.jpg'
const Navbar = () => {
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-[#3b0a1a] via-[#5a0f2a] to-[#3b0a1a] text-white overflow-hidden">
        {/* NAVBAR */}
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-6 w-fit px-4 md:px-6 py-3 rounded-full bg-white/10 backdrop-blur-md flex gap-3 md:gap-6 text-sm"
        >
          {["Home", "About", "Projects", "Services", "Contact"].map((item) => (
            <button
              key={item}
              className="px-4 py-1 rounded-full hover:bg-gradient-to-br from-[#3b0a1a] via-[#5a0f2a] to-[#3b0a1a] transition"
            >
              {item}
            </button>
          ))}
        </motion.nav>

        {/* HERO SECTION */}
        <div className="max-w-6xl mx-auto px-4 md:px-6 mt-10 md:mt-20 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* LEFT CONTENT */}
          <div>
            <motion.span
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block mb-4 px-4 py-1 rounded-full bg-white/10 text-sm"
            >
              Available for Fullstack work
            </motion.span>

            <motion.h1
              initial={{ x: -120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-3xl md:text-5xl font-bold"
            >
              Hi, I’m <span className="text-pink-400">Nigamanda Parida</span>
            </motion.h1>

            <motion.h2
              initial={{ x: -120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-4 text-xl md:text-2xl text-pink-300"
            >
              Fullstack Developer
            </motion.h2>

            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-6 text-gray-200 max-w-md"
            >
              I create beautiful, functional, and user-centered digital
              experiences. With 2 years of experience in web development.
            </motion.p>

            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-4 text-sm text-gray-300"
            >
              <FaMapMarkerAlt size={15} className="text-red-500"/> Based in INDIA • ✅ Available Now
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-8 flex gap-4"
            >
              <button
                className="px-4 md:px-6 py-2 rounded-full bg-pink-500 hover:bg-pink-600 transition hover:shadow-[0_0_60px_rgba(255,0,180,0.65)]
                       transition-all duration-500"
              >
                Hire Me
              </button>
              <button
                className="px-4 md:px-6 py-2 rounded-full border border-pink-400 hover:bg-white/10 transition hover:shadow-[0_0_60px_rgba(255,0,180,0.65)]
                       transition-all duration-500"
              >
                Download CV
              </button>
            </motion.div>

            {/* SOCIALS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-8 flex gap-4 text-xl"
            >
              <FaGithub />
              <FaLinkedin />
              <FaInstagram />
            </motion.div>
          </div>

          {/* RIGHT IMAGE CARD */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="relative"
          >
            <div className="rounded-full bg-white shadow-2xl max-w-[400px] hover:shadow-[0_0_90px_rgba(255,0,180,0.55)]">
              <img
                src={logo}
                alt=""
                className="rounded-full w-full max-w-[400px]"
              />
            </div>

            {/* INSTAGRAM ICON */}
            <div className="absolute -right-6 top-10 text-4xl text-white/70">
              {/* <FaInstagram /> */}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
