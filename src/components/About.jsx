// About.jsx
import React from "react";
import { motion } from "framer-motion";
import myPic from "../assets/mypic.jpg";


export default function About() {
  return (
    <section
      id="about"
      className="py-16 px-6 bg-black text-white"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE - IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src={myPic}
            alt="profile"
            className="w-60 h-60 rounded-2xl object-cover shadow-lg border border-gray-700"
          />
        </motion.div>

        {/* RIGHT SIDE - TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">
            About <span className="text-blue-500">Me</span>
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            I'm Murugan — a passionate Web Developer who loves building fast,
            clean and modern websites using React and Tailwind CSS.  
            I enjoy learning new technologies and creating beautiful UI that feels smooth and user-friendly.
          </p>

          <div className="space-y-1">
            <p className="text-gray-400">🎓 B.E Computer Science Engineering (Final Year)</p>
            <p className="text-gray-400">💻 Full Stack Developer (MERN)</p>
            <p className="text-gray-400">🚀 Currently improving: React + Node.js</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
