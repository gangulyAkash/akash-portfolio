export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative min-h-[calc(100vh-64px)]
        flex items-center
        overflow-hidden
      "
    >
      {/* Subtle hero glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-[8%] top-[22%]
          h-72 w-72
          rounded-full
          bg-blue-500/[0.035]
          blur-3xl
        "
      />

      <div
        className="
          relative z-10
          w-full max-w-6xl
          mx-auto
          px-6 sm:px-8 lg:px-10
          py-20 md:py-24
        "
      >
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[minmax(0,1fr)_300px]
            gap-14 lg:gap-20
            items-center
          "
        >
          {/* =====================================================
              LEFT — HERO CONTENT
          ===================================================== */}
          <div className="max-w-4xl">

            {/* Engineering label */}
            <div
              className="
                hero-reveal
                flex items-center gap-3
                mb-7
              "
            >
              <span
                className="
                  block h-px w-10
                  bg-blue-400/70
                "
              />

              <p
                className="
                  text-[11px] sm:text-xs
                  uppercase
                  tracking-[0.24em]
                  text-blue-300/75
                  font-medium
                "
              >
                Civil Engineer · BIM · Structural Engineering
              </p>
            </div>

            {/* Name */}
            <h1
              className="
                hero-reveal hero-delay-1
                text-[3.5rem]
                sm:text-[4.5rem]
                md:text-[5.4rem]
                lg:text-[6rem]
                xl:text-[6.4rem]
                leading-[0.9]
                tracking-[-0.055em]
                font-semibold
                text-white
              "
            >
              Akash
              <br />
              <span className="text-white/90">
                Ganguly
              </span>
            </h1>

            {/* Accent line */}
            <div
              className="
                hero-reveal hero-delay-2
                mt-8 mb-7
                flex items-center gap-3
              "
            >
              <span className="h-px w-16 bg-blue-400/70" />

              <span
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.28em]
                  text-gray-600
                "
              >
                ENGINEERING · DESIGN · EXECUTION
              </span>
            </div>

            {/* Description */}
            <p
              className="
                hero-reveal hero-delay-3
                max-w-2xl
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-7
                md:leading-8
                text-gray-400
              "
            >
              Civil Engineering graduate with hands-on experience in
              construction supervision, highway projects, structural analysis,
              and quality control. Skilled in AutoCAD, STAAD.Pro, Revit,
              and engineering project development.
            </p>

            {/* =====================================================
                ACTIONS
            ===================================================== */}
            <div
              className="
                hero-reveal hero-delay-4
                mt-9
                flex flex-wrap
                items-center
                gap-3
              "
            >
              {/* Primary */}
              <a
                href="#projects"
                className="
                  group
                  relative
                  inline-flex
                  items-center
                  gap-3
                  rounded-md
                  bg-white
                  px-6 py-3
                  text-sm
                  font-semibold
                  text-black
                  overflow-hidden
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:shadow-[0_0_30px_rgba(255,255,255,0.12)]
                "
              >
                <span className="relative z-10">
                  View Projects
                </span>

                <span
                  className="
                    relative z-10
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>
              </a>

              {/* CV */}
              <a
                href="/Akash_Ganguly_CV.pdf"
                download="Akash_Ganguly_CV.pdf"
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-md
                  border
                  border-white/15
                  bg-white/[0.025]
                  px-6 py-3
                  text-sm
                  font-medium
                  text-gray-200
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:border-blue-400/40
                  hover:bg-blue-400/[0.06]
                  hover:text-white
                "
              >
                Download CV
                <span className="text-gray-500">↓</span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/akash-ganguly-0534882b9/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-3 py-3
                  text-sm
                  text-gray-500
                  transition-colors duration-300
                  hover:text-white
                "
              >
                LinkedIn
                <span>↗</span>
              </a>
            </div>

            {/* =====================================================
                SMALL ENGINEERING META
            ===================================================== */}
            <div
              className="
                hero-reveal hero-delay-5
                mt-12
                flex flex-wrap
                items-center
                gap-x-7 gap-y-3
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-gray-600
              "
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400/70" />
                Structural Design
              </span>

              <span>•</span>

              <span>BIM & CAD</span>

              <span>•</span>

              <span>Construction</span>

              <span>•</span>

              <span>Quality Control</span>
            </div>
          </div>

          {/* =====================================================
              RIGHT — PROFILE
          ===================================================== */}
          <div
            className="
              hero-reveal hero-delay-2
              relative
              flex
              justify-center
              lg:justify-end
            "
          >
            {/* Technical corner marks */}
            <div
              className="
                absolute
                -top-5 -right-5
                hidden sm:block
                h-12 w-12
                border-t border-r
                border-blue-400/30
              "
            />

            <div
              className="
                absolute
                -bottom-5 -left-5
                hidden sm:block
                h-12 w-12
                border-b border-l
                border-blue-400/30
              "
            />

            {/* Image frame */}
            <div
              className="
                relative
                w-[220px]
                sm:w-[250px]
                lg:w-[270px]
              "
            >
              {/* Outer blueprint frame */}
              <div
                className="
                  absolute
                  -inset-3
                  border
                  border-blue-400/10
                  rounded-xl
                "
              />

              {/* Glow */}
              <div
                className="
                  absolute
                  inset-0
                  rounded-xl
                  bg-blue-500/[0.04]
                  blur-xl
                "
              />

              {/* Image */}
              <div
                className="
                  relative
                  overflow-hidden
                  rounded-xl
                  border
                  border-white/15
                  bg-[#101214]
                  shadow-[0_25px_70px_rgba(0,0,0,0.5)]
                "
              >
                <img
                  src="/images/akash-profile.jpg"
                  alt="Akash Ganguly"
                  className="
                    block
                    w-full
                    aspect-[3/4]
                    object-cover
                    object-top
                    opacity-95
                    transition-transform
                    duration-700
                    hover:scale-[1.025]
                  "
                />

                {/* Image overlay */}
                <div
                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/25
                    via-transparent
                    to-white/[0.025]
                  "
                />
              </div>

              {/* Image technical label */}
              <div
                className="
                  absolute
                  -bottom-8
                  right-0
                  text-[9px]
                  uppercase
                  tracking-[0.22em]
                  text-gray-600
                "
              >
                PROFILE / 01
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom technical marker */}
      <div
        aria-hidden="true"
        className="
          absolute
          bottom-8
          left-1/2
          hidden md:flex
          -translate-x-1/2
          items-center
          gap-3
          text-[9px]
          uppercase
          tracking-[0.3em]
          text-gray-700
        "
      >
        <span className="h-px w-8 bg-gray-800" />
        SCROLL TO EXPLORE
        <span className="h-px w-8 bg-gray-800" />
      </div>
    </section>
  );
}