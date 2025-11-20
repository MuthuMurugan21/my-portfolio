import React from "react";
import Hero from "./components/Hero";
import Contact from "./components/Contact";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function Nav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/10 shadow-lg border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide text-white">
          Murugan<span className="text-blue-400">.</span>
        </h1>

        {/* Menu */}
        <div className="space-x-6 hidden md:block">
          <a href="#skills" className="text-sm text-gray-200 hover:text-blue-400 transition">Skills</a>
          <a href="#projects" className="text-sm text-gray-200 hover:text-blue-400 transition">Projects</a>
          <a href="#about" className="text-sm text-gray-200 hover:text-blue-400 transition">About</a>
          <a href="#contact" className="text-sm text-gray-200 hover:text-blue-400 transition">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="mt-20 bg-gradient-to-r from-[#0f172a] to-[#1e293b] text-gray-300 py-10">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

    {/* Logo + Quote */}
    <div>
      <h1 className="text-3xl font-bold text-white">
        Murugan<span className="text-blue-400">.</span>
      </h1>
      <p className="mt-3 text-sm text-gray-400">
        Crafting clean, modern and powerful web experiences.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h2 className="text-xl font-semibold text-white mb-3">Quick Links</h2>
      <ul className="space-y-2 text-sm">
        <li><a href="#skills" className="hover:text-blue-400 transition">Skills</a></li>
        <li><a href="#projects" className="hover:text-blue-400 transition">Projects</a></li>
        <li><a href="#about" className="hover:text-blue-400 transition">About</a></li>
        <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
      </ul>
    </div>

    {/* Social */}
    <div>
      <h2 className="text-xl font-semibold text-white mb-3">Social</h2>
      <ul className="space-y-2 text-sm">
        <li><a href="#" className="hover:text-blue-400 transition">Instagram</a></li>
        <li><a href="https://www.linkedin.com/in/n-murugan-049b13203/" className="hover:text-blue-400 transition">LinkedIn</a></li>
        <li><a href="https://github.com/MuthuMurugan21" className="hover:text-blue-400 transition">GitHub</a></li>
      </ul>
    </div>
  </div>

  <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700/40 pt-6">
    © {new Date().getFullYear()} Murugan — All Rights Reserved.
  </div>
</footer>

    </div>
  );
}
