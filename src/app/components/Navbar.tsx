"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#certifications", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-white transition-opacity duration-200 hover:opacity-80"
        >
          Salfarisi
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-300 transition-all duration-200 hover:text-cyan-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          className="relative flex h-6 w-6 items-center justify-center md:hidden"
          aria-label="Toggle Menu"
        >
          <span
            className={`absolute h-[2px] w-6 bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${open ? "rotate-45" : "-translate-y-2"
              }`}
          />

          <span
            className={`absolute h-[2px] w-6 bg-white transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${open ? "opacity-0" : "opacity-100"
              }`}
          />

          <span
            className={`absolute h-[2px] w-6 bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${open ? "-rotate-45" : "translate-y-2"
              }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:hidden ${open
            ? "max-h-80 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2"
          }`}
      >
        <div className="flex flex-col gap-4 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-slate-300 transition-all duration-200 hover:translate-x-1 hover:text-cyan-400"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}