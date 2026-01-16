import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaMobileAlt, FaPalette } from "react-icons/fa";
const Skills = () => {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      desc: `I create responsive, modern websites using the latest technologies and best practices.
From concept to deployment, I ensure your website looks great and performs perfectly.`,
      tags: ["Responsive Design", "Performance Optimized", "SEO Friendly"],
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Development",
      desc: `Building cross-platform mobile applications that run seamlessly on both
iOS and Android devices using modern frameworks and tools.`,
      tags: ["Cross-Platform", "Native Performance", "User-Friendly"],
    },
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      desc: `Designing intuitive and beautiful user interfaces that deliver exceptional
user experiences. I focus on usability, accessibility, and visual appeal.`,
      tags: ["User-Centered", "Modern Design", "Accessibility"],
    },
  ];
  return (
    <div>
      <div className="relative min-h-screen bg-gradient-to-br from-[#5a0f2a] via-[#3b0a1a] to-[#5a0f2a] overflow-hidden text-white py-24">
        {/* GLOW */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px]  rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* HEADING */}
          <motion.h2
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center text-3xl tracking-widest text-red-400 mb-20"
          >
            OUR FEATURES & SERVICES
            <div className="w-20 h-[2px] bg-red-400 mx-auto mt-4" />
          </motion.h2>

          {/* CARDS */}
          <div className="grid md:grid-cols-3 gap-10">
            {services.map((item, i) => (
              <motion.div
                key={i}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-[0_0_40px_#ff3b8d30]"
              >
                {/* ICON */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-pink-600/30 flex items-center justify-center text-2xl text-pink-400 shadow-[0_0_30px_#ff3b8d]">
                  {item.icon}
                </div>

                {/* TITLE */}
                <h3 className="text-xl text-center mb-4">{item.title}</h3>

                {/* DESC */}
                <p className="text-sm text-gray-300 text-center leading-relaxed mb-8">
                  {item.desc}
                </p>

                {/* TAGS */}
                <div className="flex flex-col gap-3 items-center">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-1 text-xs rounded-full bg-pink-500/20 border border-pink-400/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
