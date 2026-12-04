
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Doctor's Name */}
        <a
          href="#"
          className="text-lg md:text-xl font-bold text-slate-900"
        >
          Dr. Tazammal Ahmed Raj
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#about" className="hover:text-amber-700 transition-colors">
            About
          </a>

          <a href="#education" className="hover:text-amber-700 transition-colors">
            Education
          </a>

          <a href="#experience" className="hover:text-amber-700 transition-colors">
            Experience
          </a>

          <a href="#contact" className="hover:text-amber-700 transition-colors">
            Contact
          </a>
        </div>

        {/* Contact Button */}
        <a
          href="tel:01750842877"
          className="bg-blue-950 text-white px-5 py-3 rounded-lg text-sm hover:bg-blue-900 hover:-translate-y-1 transition-all duration-300"
        >
          Contact
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
