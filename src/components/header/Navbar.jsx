import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass =
    "hover:text-blue-400 transition-colors duration-200 focus:outline-none focus:text-blue-400";

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-4 backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center text-white px-6 py-4">
            <a href="#Home" className="text-2xl font-extrabold tracking-wide">
              <span className="text-blue-400">My</span>{" "}
              <span className="text-purple-500">Portfolio</span>
            </a>

            <nav className="hidden lg:block">
              <ul className="flex items-center gap-8 font-semibold tracking-wide text-gray-300">
                <li><a href="#Home" className={navLinkClass}>Home</a></li>
                <li><a href="#About" className={navLinkClass}>About</a></li>
                <li><a href="#Skills" className={navLinkClass}>Skills</a></li>
                <li><a href="#Projects" className={navLinkClass}>Projects</a></li>
                <li><a href="#Contact" className={navLinkClass}>Contact</a></li>
              </ul>
            </nav>

            <button
              aria-label="Toggle menu"
              className="flex lg:hidden text-white mr-1"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <FaXmark size={28} /> : <FaBars size={28} />}
            </button>
          </div>

          {menuOpen && (
            <div className="lg:hidden px-6 pb-6">
              <ul className="grid gap-3 text-gray-200 font-medium">
                <li><a onClick={() => setMenuOpen(false)} href="#Home" className={navLinkClass}>Home</a></li>
                <li><a onClick={() => setMenuOpen(false)} href="#About" className={navLinkClass}>About</a></li>
                <li><a onClick={() => setMenuOpen(false)} href="#Skills" className={navLinkClass}>Skills</a></li>
                <li><a onClick={() => setMenuOpen(false)} href="#Projects" className={navLinkClass}>Projects</a></li>
                <li><a onClick={() => setMenuOpen(false)} href="#Contact" className={navLinkClass}>Contact</a></li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
