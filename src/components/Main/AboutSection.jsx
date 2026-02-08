import React from "react";
import { profile } from "../../profile";
import Reveal from "../Reveal";

const AboutSection = () => {
  return (
    <section id="About" className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-10">
        <p className="text-xs tracking-widest uppercase text-gray-400">About</p>
        <h2 className="text-3xl md:text-4xl font-extrabold">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {profile.name}
          </span>
        </h2>
        <p className="text-gray-300 mt-2">{profile.role}</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        <Reveal from="left" className="md:col-span-4">
          <div className="relative w-44 h-44 md:w-56 md:h-56 mx-auto">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-600/60 to-blue-500/60 blur-2xl" />
            <img
              src={profile.photo}
              alt="Anmol Tyagi"
              className="relative w-full h-full object-cover rounded-3xl border border-white/10"
            />
          </div>
        </Reveal>

        <Reveal from="right" className="md:col-span-8">
          <p className="text-gray-300 leading-relaxed">{profile.summary}</p>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3">Tech I use</h3>
            <div className="flex flex-wrap gap-2 text-gray-200">
              {profile.skills.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm pill-hover">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutSection;


