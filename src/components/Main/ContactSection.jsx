import React from "react";
import { profile } from "../../profile";
import Reveal from "../Reveal";

const ContactSection = () => {
  return (
    <section id="Contact" className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-gray-400">
          Contact
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold">Get in touch</h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {[
          {
            label: "Phone",
            content: profile.phone,
            href: `tel:${profile.phone}`,
          },
          {
            label: "Email",
            content: profile.email,
            href: `mailto:${profile.email}`,
          },
          {
            label: "LinkedIn",
            content: "Profile",
            href: profile.links.linkedin,
          },
          {
            label: "GitHub",
            content: "Repository",
            href: profile.links.github,
          },
          {
            label: "Resume",
            content: "View",
            href: profile.links.resume,
          },
        ].map((c, i) => (
          <Reveal key={c.label} from={i % 2 === 0 ? "left" : "right"}>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 card-hover">
              <p className="text-gray-400 text-sm">{c.label}</p>
              <a
                className="text-lg underline btn-hover"
                target={
                  c.label === "Phone" || c.label === "Email"
                    ? undefined
                    : "_blank"
                }
                rel={
                  c.label === "Phone" || c.label === "Email"
                    ? undefined
                    : "noreferrer"
                }
                href={c.href}
              >
                {c.content}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ContactSection;
