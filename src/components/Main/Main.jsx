import React from "react";
import { profile } from "../../profile";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaNodeJs, FaPython } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import Reveal from "../Reveal";
import AboutSection from "./AboutSection";
import EducationSection from "./EducationSection";
import ContactSection from "./ContactSection";
import ProjectsSection from "./ProjectsSection";

const Main = () => {
  return (
    <main className="relative z-10 text-white">
      <AboutSection />

      <section id="Skills" className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold mb-4">Skills</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 text-gray-200">
          {profile.skills.map((s, i) => {
            const icons = {
              "HTML": <FaHtml5 className="text-orange-400" />,
              "CSS": <FaCss3Alt className="text-blue-400" />,
              "JavaScript": <FaJs className="text-yellow-300" />,
              "React.js": <FaReact className="text-cyan-400" />,
              "Bootstrap": <FaBootstrap className="text-purple-400" />,
              "Tailwind CSS": <SiTailwindcss className="text-sky-400" />,
              "Node.js": <FaNodeJs className="text-green-400" />,
              "Python": <FaPython className="text-blue-300" />,
            };
            return (
              <Reveal key={s} from={i % 2 === 0 ? "left" : "right"}>
                <li className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 pill-hover">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{icons[s]}</span>
                    <span>{s}</span>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
};

export default Main;
