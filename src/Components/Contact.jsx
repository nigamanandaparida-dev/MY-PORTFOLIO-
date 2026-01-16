import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-[#5a0f2a] via-[#3b0a1a] to-[#5a0f2a] text-white overflow-hidden flex items-center justify-center px-6">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h2 className="text-2xl md:text-4xl font-semibold mb-4">Get In Touch</h2>
            <p className="text-gray-300 mb-8 max-w-md">
              Let’s collaborate! I am always open to discussing exciting
              projects and new opportunities.
            </p>

            {/* Info */}
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-pink-500" />
                <span>Nigamandaparida600@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-pink-500" />
                <span>+91 8249178268</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-pink-500" />
                <span>INDIA, ODISHA</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-8">
              {[FaInstagram, FaLinkedinIn, FaWhatsapp].map((Icon, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border border-pink-500/40
                           flex items-center justify-center text-pink-400
                           hover:bg-pink-500 hover:text-white transition"
                >
                  <Icon />
                </div>
              ))}
            </div>

            {/* Username */}
            <div className="mt-14 text-xl md:text-3xl font-bold tracking-widest text-white/80">
              @NIGAMANANDA
            </div>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Glass Card */}
            <div
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10
                       shadow-[0_0_60px_rgba(255,0,120,0.25)]
                       p-8"
            >
              <form className="space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-black/40 text-white px-4 py-3 rounded-lg
                           outline-none border border-white/10 focus:border-pink-500"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-black/40 text-white px-4 py-3 rounded-lg
                           outline-none border border-white/10 focus:border-pink-500"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full bg-black/40 text-white px-4 py-3 rounded-lg
                           outline-none border border-white/10 focus:border-pink-500 resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-pink-600
                           hover:bg-pink-700 transition text-white hover:shadow-[0_0_60px_rgba(255,0,140,0.55)]"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
