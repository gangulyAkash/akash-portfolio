export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#08090a]/90">

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Left */}
          <div className="text-center md:text-left">

            <p className="text-white font-medium">
              Akash Ganguly
            </p>

            <p className="text-xs text-gray-500 mt-1 tracking-wide">
              Civil Engineer · BIM · Structural Engineering
            </p>

          </div>

          {/* Center */}
          <div className="flex items-center gap-6 text-sm text-gray-500">

            <a
              href="#about"
              className="hover:text-white transition"
            >
              About
            </a>

            <a
              href="#projects"
              className="hover:text-white transition"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="hover:text-white transition"
            >
              Contact
            </a>

          </div>

          {/* Right */}
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Akash Ganguly
          </p>

        </div>

        <div className="mt-8 pt-5 border-t border-white/5 flex flex-col md:flex-row justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-600">

          <span>
            ENGINEERING · DESIGN · EXECUTION
          </span>

          <span>
            PORTFOLIO / 01
          </span>

        </div>

      </div>

    </footer>
  );
}