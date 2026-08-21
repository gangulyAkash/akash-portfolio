export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo / Name */}
        <a
          href="#"
          className="text-sm font-semibold text-white tracking-tight hover:text-gray-300 transition"
        >
          Akash Ganguly
        </a>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-7 text-sm text-gray-400">

          <a
            href="#about"
            className="hover:text-white transition-colors"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-white transition-colors"
          >
            Skills
          </a>

          <a
            href="#experience"
            className="hover:text-white transition-colors"
          >
            Experience
          </a>

          <a
            href="#projects"
            className="hover:text-white transition-colors"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-white transition-colors"
          >
            Contact
          </a>

          {/* CV */}
          <a
            href="/Akash_Ganguly_CV.pdf"
  download="Akash_Ganguly_CV.pdf"
  className="text-white border border-white/15 px-3 py-1.5 rounded-md hover:border-white/40 transition-colors"
>
  CV
</a>

        </div>

      </div>

    </nav>
  );
}