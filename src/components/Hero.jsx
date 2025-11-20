// Hero.jsx
import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[70vh] flex flex-col justify-center items-center text-center px-6 bg-black text-white"
    >
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-500">Murugan</span>
      </h1>

      <p className="text-gray-300 max-w-xl mb-8">
        I'm a passionate Web Developer who builds clean, modern and responsive
        web applications using React, Tailwind CSS and MERN stack.
      </p>

      <a
        href="#projects"
        className="px-6 py-3 bg-blue-600 rounded-xl font-semibold hover:bg-blue-700 transition"
      >
        View My Projects
      </a>
    </section>
  );
}
