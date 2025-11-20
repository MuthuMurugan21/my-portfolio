// Projects.jsx
import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "React Portfolio Website",
      desc: "A modern responsive portfolio using React + Tailwind CSS.",
      link: "#"
    },
    {
      title: "MERN Stack App",
      desc: "Full stack app built using MongoDB, Express, React, Node.js.",
      link: "#"
    },
    {
      title: "Weather App",
      desc: "Live weather search app using API integration.",
      link: "#"
    },
    {
      title: "Todo App",
      desc: "Simple task manager created using React hooks.",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-16 px-6 bg-gray-950 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-500">Projects</span>
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:scale-105 hover:shadow-blue-500/20 transition-transform duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-300 mb-4">{p.desc}</p>

            <a
              href={p.link}
              className="px-4 py-2 bg-blue-600 rounded-xl inline-block hover:bg-blue-700 transition"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
