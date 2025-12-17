import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <Image
            src="/sglogo.png"
            alt="SocialGradeup logo"
            width={32}
            height={32}
            priority
          />
          <span className="text-xl font-semibold">
            SocialGradeup
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm text-gray-600">
          <a href="#services" className="hover:text-gray-900">Services</a>
          <a href="#portfolio" className="hover:text-gray-900">Portfolio</a>
          <a href="#clients" className="hover:text-gray-900">Clients</a>
          <a href="#contact" className="hover:text-gray-900">Contact</a>
        </nav>

        {/* CTA */}
        <a
          href="tel:+918088576209"
          className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Call / WhatsApp
        </a>

      </div>
    </header>
  );
}
