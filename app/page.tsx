export default function Home() {
  return (
    <main className="bg-[#0B0F19] text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-40">

        {/* HERO */}
        <section id="hero" className="text-center space-y-6 scroll-mt-24">
          <p className="text-sm uppercase tracking-widest text-cyan-400">
            Engineering Digital Growth
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Build Brands. <br className="hidden md:block" />
            Scale Digitally.
          </h1>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            SocialGradeup is a tech-driven digital production house delivering
            scalable marketing, content, and web solutions.
          </p>

          <div className="flex justify-center gap-4 pt-6">
            <a href="#products" className="px-8 py-3 rounded-xl bg-cyan-500 text-black font-medium hover:bg-cyan-400">
              View Products
            </a>
            <a href="#contact" className="px-8 py-3 rounded-xl border border-white/20 hover:border-cyan-400">
              Work With Us
            </a>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="space-y-16 scroll-mt-24">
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
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition"
              >
                <h3 className="font-semibold text-lg">{service}</h3>
                <p className="text-gray-400 mt-2">
                  Result-driven solutions built for scale.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="space-y-16 scroll-mt-24 text-center">
          <h2 className="text-3xl font-semibold">Our Products</h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            Free, fast, and practical tools built for everyone. No signup. No cost.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "QR Code Generator", status: "Coming Soon" },
              { name: "Certificate Generator", status: "Coming Soon" },
              { name: "More Free Tools", status: "In Progress" },
            ].map((product) => (
              <div
                key={product.name}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-cyan-400 mt-2">
                  {product.status}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="space-y-16 scroll-mt-24 text-center">
          <h2 className="text-3xl font-semibold">Our Portfolio</h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            A snapshot of brands, campaigns, and digital solutions we’ve worked on.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 text-sm"
              >
                Work Preview
              </div>
            ))}
          </div>
        </section>

        {/* CLIENTS */}
        <section id="clients" className="space-y-16 scroll-mt-24 text-center">
          <h2 className="text-3xl font-semibold">Our Clients</h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            Trusted by startups, businesses, creators, and organizations.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Client A", "Client B", "Client C", "Client D"].map((client) => (
              <div
                key={client}
                className="h-20 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 text-sm"
              >
                {client}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          id="contact"
          className="text-center space-y-6 border-t border-white/10 pt-24 scroll-mt-24"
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
    </main>
  );
}
