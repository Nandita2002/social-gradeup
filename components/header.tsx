"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const sections = ["services", "products", "portfolio", "clients", "contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  /* 🔹 Active section highlight */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -40% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* 🔹 Hide header on scroll */
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll && current > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
  <header
    className={`sticky top-0 z-50 transition-transform duration-300 ${
      hidden ? "-translate-y-full" : "translate-y-0"
    } bg-[#0B0F19]/80 backdrop-blur border-b border-white/10`}
  >
    <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

      {/* Brand */}
      <div className="flex items-center gap-2">
        <Image
          src="/sglogo.png"
          alt="SocialGradeup logo"
          width={32}
          height={32}
          priority
        />
        <span className="text-lg md:text-xl font-semibold tracking-tight text-white">
          SocialGradeup
        </span>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-8 text-sm font-medium">
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className={`relative transition ${
              active === id
                ? "text-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}

            {/* Active underline */}
            {active === id && (
              <span className="absolute -bottom-1 left-0 w-full h-px bg-cyan-400" />
            )}
          </a>
        ))}
      </nav>

      {/* Desktop CTA */}
      <a
        href="tel:+918088576209"
        className="hidden md:inline-flex px-4 py-2 rounded-lg text-sm font-medium
        bg-cyan-500 text-black hover:bg-cyan-400 transition"
      >
        Call / WhatsApp
      </a>

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-2xl text-white"
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>
    </div>

    {/* Mobile Menu */}
    {open && (
      <div className="md:hidden bg-[#0B0F19]/95 backdrop-blur border-t border-white/10">
        <nav className="flex flex-col px-6 py-6 space-y-6 text-base font-medium">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`${
                active === id
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}

          <a
            href="tel:+918088576209"
            className="mt-4 text-center px-4 py-3 rounded-lg
            bg-cyan-500 text-black font-medium"
          >
            Call / WhatsApp
          </a>
        </nav>
      </div>
    )}
  </header>
);

}
