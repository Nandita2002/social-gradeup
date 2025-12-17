export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">

      {/* HERO */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Build Brands. Scale Digitally.
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          SocialGradeup is a digital marketing platform offering social media
          management, content creation, brand promotions, and web development.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="space-y-12 scroll-mt-24">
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
            <div key={service} className="p-6 border rounded-xl">
              <h3 className="font-semibold text-lg">{service}</h3>
              <p className="text-gray-600 mt-2">
                Result-focused solutions designed to increase visibility,
                trust, and conversions.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="space-y-12 text-center scroll-mt-24">
        <h2 className="text-3xl font-semibold">Why SocialGradeup</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold">Strategy First</h3>
            <p className="text-gray-600 mt-2">
              We build digital strategies aligned with real business goals.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Creative + Technical</h3>
            <p className="text-gray-600 mt-2">
              Content, design, and technology under one roof.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Growth Focused</h3>
            <p className="text-gray-600 mt-2">
              Everything we do is optimized for reach, engagement, and ROI.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="space-y-12 text-center scroll-mt-24">
        <h2 className="text-3xl font-semibold">How We Work</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {["Understand", "Plan", "Execute", "Scale"].map((step) => (
            <div key={step} className="p-6 border rounded-xl font-medium">
              {step}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="text-center space-y-6 border-t pt-24 scroll-mt-24">
        <h2 className="text-3xl font-semibold">
          Ready to Grow Your Brand?
        </h2>
        <p className="text-gray-600">
          Let’s build a digital presence that actually works.
        </p>
        <a
          href="tel:+918088576209"
          className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
        >
          Call / WhatsApp
        </a>
      </section>

      {/* PORTFOLIO */}
<section id="portfolio" className="space-y-12 scroll-mt-24">
  <h2 className="text-3xl font-semibold text-center">
    Our Portfolio
  </h2>

  <p className="text-center text-gray-600 max-w-3xl mx-auto">
    A glimpse of brands, creatives, videos, and digital solutions we’ve worked on.
  </p>

  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
    {[1, 2, 3, 4, 5, 6].map((item) => (
      <div
        key={item}
        className="aspect-square border rounded-xl flex items-center justify-center text-gray-400 text-sm"
      >
        Work Preview
      </div>
    ))}
  </div>
</section>

{/* CLIENTS */}
<section id="clients" className="space-y-12 scroll-mt-24">
  <h2 className="text-3xl font-semibold text-center">
    Our Clients
  </h2>

  <p className="text-center text-gray-600 max-w-3xl mx-auto">
    Trusted by businesses, startups, organizations, and personal brands.
  </p>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
    {["Client A", "Client B", "Client C", "Client D"].map((client) => (
      <div
        key={client}
        className="h-20 border rounded-xl flex items-center justify-center text-gray-500 text-sm"
      >
        {client}
      </div>
    ))}
  </div>
</section>


      {/* FOOTER */}
      <footer className="text-center text-sm text-gray-500 pt-12">
        © {new Date().getFullYear()} SocialGradeup. All rights reserved.
      </footer>

    </main>
  );
}
