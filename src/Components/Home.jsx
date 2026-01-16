import React from 'react'
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
const Home = () => {
    const navigate = useNavigate();
    const fromLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 1 + i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const fromBottom = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 1.4 + i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const fromTop = {
  hidden: { opacity: 0, y: -30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.8 + i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};
  return (
    <div>
          <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#7b003a,transparent_70%)] opacity-60" />

      {/* ================= STABLE GLASS CONTAINER ================= */}
      <div
        className="relative z-10 w-[90%] max-w-6xl rounded-3xl 
        bg-white/5 backdrop-blur-xl border border-white/10 
        px-4 md:px-10 py-8 md:py-12 grid md:grid-cols-2 gap-6 md:gap-10"
      >

        {/* ================= LEFT SIDE ================= */}
        <div className="flex flex-col justify-center">

          {/* TOP TAGS */}
          <div className="flex gap-3 mb-6 text-xs text-white/60 overflow-hidden">
            {["SYSTEM READY", "PORTFOLIO 2026", "UI LOADING"].map((tag, i) => (
              <motion.span
                key={tag}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fromTop}
                className="px-3 py-1 rounded-full bg-white/5"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* TITLE */}
          <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            <motion.span
              initial="hidden"
              animate="visible"
              variants={fromLeft}
              custom={1}
              className="block"
            >
              Welcome to
            </motion.span>

            <motion.span
              initial="hidden"
              animate="visible"
              variants={fromLeft}
              custom={2}
              className="block"
            >
              my Portfolio
            </motion.span>

            <motion.span
              initial="hidden"
              animate="visible"
              variants={fromBottom}
              custom={3}
              className="block"
            >
              Website
            </motion.span>
          </h1>

          {/* DESCRIPTION */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fromBottom}
            custom={4}
            className="mt-5 text-white/60 max-w-md text-sm"
          >
            Building modern, reliable, and fast digital experiences with clean UI
            and solid engineering. Want to know more about me click on <span className='text-yellow-500'>ViewProfile</span>
          </motion.p>

          {/* BUTTONS */}
          <div className="mt-6 flex gap-3">
            {[ "ViewProfile"].map((btn, i) => (
              <motion.button 
                key={btn}
                initial="hidden"
                animate="visible"
                variants={fromBottom}
                custom={5 + i}
                whileHover={{ scale: 1.08 }}
                onClick={() => navigate('/collection')}
                className="px-4 py-2 rounded-full bg-white/10 
                text-sm text-yellow-400 hover:bg-white/20 transition"
              >
                {btn}
              </motion.button>
            ))}
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="relative flex items-center justify-center">

          <div className="w-full h-full rounded-2xl bg-black/40 
          border border-white/10 p-6 relative">

           

            {/* CIRCLE AREA */}
            <div className="relative w-32 md:w-56 h-32 md:h-56 mx-auto flex items-center justify-center">

              {/* OUTER ROTATING RING */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-red-500/40"
              />

              {/* ORBITING SMALL CIRCLES */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <motion.span
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 7 + i * 2,
                    ease: "linear",
                  }}
                  className="absolute w-full h-full"
                >
                  <span
                    className="absolute top-2 left-1/2 w-2 h-2 
                    bg-red-500 rounded-full shadow-[0_0_10px_#ff004c]"
                  />
                </motion.span>
              ))}

              {/* CENTER WELCOME */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fromBottom}
                custom={5}
                className="w-20 md:w-32 h-20 md:h-32 rounded-full 
                bg-[radial-gradient(circle,#ff004c,#3a0015)]
                flex items-center justify-center text-white 
                text-xs md:text-sm tracking-widest"
              >
                WELCOME
              </motion.div>
            </div>

            {/* STATS */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fromBottom}
              custom={6}
              className="flex justify-between mt-6 text-white/50 text-xs"
            >
              <span>06 Loaded</span>
              <span>12ms Stable</span>
            </motion.div>

            {/* STATUS */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fromTop}
              custom={7}
              className="absolute top-6 left-6 text-green-400 text-xs"
            >
              ● ONLINE
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fromTop}
              custom={8}
              className="absolute top-6 right-6 text-white/70 text-sm tracking-widest"
            >
              @NIGAMANANDA
            </motion.div>
          </div>
        </div>
      </div>
    </div>

    </div>
  )
}

export default Home
