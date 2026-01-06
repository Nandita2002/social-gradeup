"use client";

import { useEffect } from "react";

export default function Home() {
  /* 🔹 Section reveal animation */
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative text-white bg-[#0B0F19] overflow-hidden pb-20 md:pb-0">

      {/* 🔹 SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SocialGradeup",
            url: "https://socialgradeup.com",
            logo: "https://socialgradeup.com/sglogo.png",
            description:
              "SocialGradeup provides free online tools like QR Code Generator and scalable digital growth solutions.",
          }),
        }}
      />

      {/* 🔹 Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl" />
      </div>

      {/* 🔹 Faint tech grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-24 space-y-28 md:space-y-40">

        {/* HERO */}
        <section
          id="hero"
          className="relative min-h-[70vh] text-center space-y-6 scroll-mt-24"
        >
          <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />
          </div>

          <p className="text-sm uppercase tracking-widest text-cyan-400">
            Engineering Digital Growth
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Build Brands.
            <br className="hidden md:block" />
            Scale Digitally.
          </h1>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            SocialGradeup builds free online tools and scalable digital solutions
            for modern businesses and creators.
          </p>

          <div className="flex justify-center gap-4 pt-6">
            <a
              href="#products"
              className="px-8 py-3 rounded-xl bg-cyan-500 text-black font-medium hover:bg-cyan-400"
            >
              View Products
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-xl border border-white/20 hover:border-cyan-400"
            >
              Work With Us
            </a>
          </div>
        </section>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* SERVICES */}
        <section
          id="services"
          className="reveal space-y-16 scroll-mt-24"
        >
          <h2 className="text-3xl font-semibold text-center">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Social Media Management",
              "Video Editing & Reels",
              "Graphic Designing",
              "Corporate Video & Photo Shoots",
              "Brand Promotions & Campaigns",
              "Web Development Solutions",
            ].map((service) => (
              <div
                key={service}
                className="p-6 rounded-2xl bg-white/5 border border-white/10
                hover:border-cyan-400/50 hover:shadow-[0_0_40px_-15px_rgba(34,211,238,0.4)]
                transition"
              >
                <h3 className="font-semibold text-lg">{service}</h3>
                <p className="text-gray-400 mt-2">
                  Result-driven solutions built for scale.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* PRODUCTS */}
        <section
          id="products"
          className="reveal space-y-16 scroll-mt-24 text-center"
        >
          <h2 className="text-3xl font-semibold">
            Free Online Tools & Products
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            Free, fast, and practical tools built for everyone. No signup. No cost.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Free QR Code Generator", status: "Coming Soon" },
              { name: "Certificate Generator", status: "Coming Soon" },
              { name: "More Free Tools", status: "In Progress" },
            ].map((product) => (
              <div
                key={product.name}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/10
                hover:border-cyan-400 transition cursor-pointer"
              >
                <span className="absolute -top-3 right-4 text-xs px-3 py-1 rounded-full
                bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                  Free Tool
                </span>

                <h3 className="font-semibold mt-4">{product.name}</h3>
                <p className="text-sm text-cyan-400 mt-2">
                  {product.status}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* PORTFOLIO */}
        <section
          id="portfolio"
          className="reveal space-y-16 scroll-mt-24 text-center"
        >
          <h2 className="text-3xl font-semibold">Our Portfolio</h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            A snapshot of brands, campaigns, and digital solutions we’ve worked on.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="aspect-square rounded-xl bg-white/5 border border-white/10
                hover:border-cyan-400 transition flex items-center justify-center text-gray-500 text-sm"
              >
                Work Preview
              </div>
            ))}
          </div>
        </section>

        {/* CLIENTS */}
        <section
          id="clients"
          className="reveal space-y-16 scroll-mt-24 text-center"
        >
          <h2 className="text-3xl font-semibold">Our Clients</h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            Trusted by startups, businesses, creators, and organizations.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Client A", "Client B", "Client C", "Client D"].map((client) => (
              <div
                key={client}
                className="h-20 rounded-xl bg-white/5 border border-white/10
                flex items-center justify-center text-gray-500 text-sm"
              >
                {client}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT / CTA */}
        <section
          id="contact"
          className="reveal text-center space-y-6 border-t border-white/10 pt-24 scroll-mt-24"
        >
          <h2 className="text-3xl font-semibold">
            Ready to Grow Your Brand?
          </h2>

          <p className="text-gray-400">
            Let’s build something scalable, practical, and real.
          </p>

          <a
            href="tel:+918088576209"
            className="inline-block px-8 py-3 rounded-xl bg-cyan-500 text-black font-medium hover:bg-cyan-400"
          >
            Call / WhatsApp
          </a>
        </section>

        {/* FOOTER */}
        <footer className="text-center text-sm text-gray-500 pt-12">
          © {new Date().getFullYear()} SocialGradeup. All rights reserved.
        </footer>
      </div>

      {/* 🔹 Mobile Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#0B0F19]/90 backdrop-blur border-t border-white/10">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm text-gray-300">
            Need a quick solution?
          </span>
          <a
            href="tel:+918088576209"
            className="px-4 py-2 rounded-lg bg-cyan-500 text-black text-sm font-medium"
          >
            Call / WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
