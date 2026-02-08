import React from "react";

function HeroSection() {
  return (
    <section id="Home" className="hero relative flex items-center justify-center min-h-[90vh] px-6">
      <div className="z-10 max-w-5xl text-center">
        <p className="text-sm md:text-base text-gray-400 tracking-widest uppercase mb-4">Welcome</p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Hi, I'm Anmol Tyagi
          </span>
        </h1>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          Frontend developer crafting smooth, delightful interfaces with React, animations, and performance in mind.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="#Projects"
            className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-colors btn-hover"
          >
            View Projects
          </a>
          <a
            href="#Contact"
            className="px-5 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold backdrop-blur-sm transition-colors btn-hover"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
