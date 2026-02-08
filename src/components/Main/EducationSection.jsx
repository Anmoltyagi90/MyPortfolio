import React from "react";
import { profile } from "../../profile";
import Reveal from "../Reveal";

const EducationSection = () => {
  return (
    <section id="Education" className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-gray-400">Education</p>
        <h2 className="text-3xl md:text-4xl font-extrabold">BCA</h2>
      </div>

      <div className="grid gap-4">
        {profile.education.map((e, i) => (
          <Reveal key={i} from={i % 2 === 0 ? "left" : "right"}>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 card-hover">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-xl font-semibold">{e.degree} – {e.institution}</h3>
                <span className="text-gray-400 text-sm">{e.period}</span>
              </div>
              <p className="text-gray-300 mt-2">{e.details}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;


