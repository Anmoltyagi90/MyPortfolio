import React from "react";
import { profile } from "../../profile";
import Reveal from "../Reveal";

const ProjectsSection = () => {
  return (
    <section id="Projects" className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-gray-400">Projects</p>
        <h2 className="text-3xl md:text-4xl font-extrabold">Highlighted work</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {profile.projects.map((p, i) => (
          <Reveal key={i} from={i % 2 === 0 ? "left" : "right"}>
            <article className="p-5 rounded-2xl bg-white/5 border border-white/10 card-hover">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-gray-300 mt-2">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-gray-200">
                {p.tech.map((t) => (
                  <span key={t} className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-xs pill-hover">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                {p.demo && (
                  <a className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 font-semibold btn-hover" target="_blank" rel="noreferrer" href={p.demo}>Live Demo</a>
                )}
                {p.source && (
                  <a className="px-4 py-2 rounded-lg border border-white/20 hover:border-white/40 font-semibold btn-hover" target="_blank" rel="noreferrer" href={p.source}>Source</a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;


