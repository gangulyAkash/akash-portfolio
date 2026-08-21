export default function Projects() {
  const technologies = [
    "Ultrasonic Pulse Velocity",
    "NDT",
    "Hypothesis Testing",
    "Machine Learning",
    "Random Forest",
    "Python",
    "Streamlit",
  ];

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">

        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="mb-16">

          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-12 bg-blue-400/70" />

            <span className="text-xs uppercase tracking-[0.22em] text-blue-300/70">
              Selected Projects
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

            <div>

              <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] text-white">
                Engineering projects.
              </h2>

              <p className="mt-5 max-w-2xl text-gray-400 leading-7">
                Selected academic and practical projects combining civil
                engineering, infrastructure, structural assessment, and
                technology.
              </p>

            </div>

            <div className="hidden md:block text-right">

              <span className="text-[9px] tracking-[0.25em] text-gray-600">
                PROJECT ARCHIVE
              </span>

              <p className="mt-2 text-xs text-gray-500 font-mono">
                PRJ / 04
              </p>

            </div>

          </div>
        </div>


        {/* =====================================================
            FEATURED PROJECT
        ===================================================== */}

        <article
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#090c0f]/75
            backdrop-blur-sm
            transition-all
            duration-500
            hover:border-blue-400/30
          "
        >

          {/* Technical top line */}
          <div
            className="
              absolute
              top-0
              left-0
              h-px
              w-24
              bg-blue-400/70
              group-hover:w-48
              transition-all
              duration-700
            "
          />

          <div className="p-7 md:p-10">

            {/* Project header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

              <div>

                <div className="flex items-center gap-3 mb-4">

                  <span className="text-[9px] font-mono tracking-[0.2em] text-blue-300/60">
                    PROJECT / 01
                  </span>

                  <span className="h-px w-8 bg-white/10" />

                  <span className="text-[9px] uppercase tracking-[0.18em] text-gray-600">
                    Final Year Project
                  </span>

                </div>

                <h3 className="text-2xl md:text-3xl font-medium tracking-[-0.025em] text-white">
                  AI Structural Health Assessment System
                </h3>

                <p className="mt-3 text-gray-400">
                  Ultrasonic Pulse Velocity Analysis in Concrete Specimens
                  Using Hypothesis Testing
                </p>

                <p className="mt-2 text-xs text-gray-600 font-mono">
                  2025 — 2026
                </p>

              </div>


              {/* Featured badge */}
              <span
                className="
                  w-fit
                  px-3
                  py-1.5
                  rounded-full
                  border
                  border-blue-400/20
                  bg-blue-400/5
                  text-[9px]
                  uppercase
                  tracking-[0.18em]
                  text-blue-300/70
                "
              >
                Featured
              </span>

            </div>


            {/* =================================================
                PROJECT IMAGES
            ================================================= */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-9">

              <div className="group/image relative overflow-hidden rounded-xl border border-white/10 bg-black">

                <img
                  src="/images/upv-device.jpg"
                  alt="Ultrasonic Pulse Velocity testing device"
                  className="
                    w-full
                    h-60
                    md:h-72
                    object-cover
                    opacity-90
                    group-hover/image:scale-[1.025]
                    transition-transform
                    duration-700
                  "
                />

                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent">

                  <span className="text-[9px] uppercase tracking-[0.18em] text-gray-400">
                    UPV Testing Equipment
                  </span>

                </div>

              </div>


              <div className="group/image relative overflow-hidden rounded-xl border border-white/10 bg-black">

                <img
                  src="/images/upv-test-diagram.jpg"
                  alt="Ultrasonic Pulse Velocity testing"
                  className="
                    w-full
                    h-60
                    md:h-72
                    object-cover
                    opacity-90
                    group-hover/image:scale-[1.025]
                    transition-transform
                    duration-700
                  "
                />

                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent">

                  <span className="text-[9px] uppercase tracking-[0.18em] text-gray-400">
                    Experimental Setup
                  </span>

                </div>

              </div>

            </div>


            {/* =================================================
                PROJECT CONTENT
            ================================================= */}

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 mt-10">

              {/* Description */}
              <div>

                <p className="text-gray-400 leading-7">
                  Developed a research-based concrete assessment system using
                  Ultrasonic Pulse Velocity testing and statistical analysis.
                  The experimental study involved 45 concrete cube specimens
                  and investigated the relationship between UPV, recycled
                  coarse aggregate percentage, and compressive strength.
                </p>

                <p className="mt-5 text-gray-400 leading-7">
                  The project combined civil engineering experimentation with
                  statistical analysis and machine learning to develop a
                  technology-assisted approach for concrete strength prediction
                  and structural health assessment.
                </p>


                {/* Technical workflow */}
                <div className="mt-8">

                  <p className="text-[9px] uppercase tracking-[0.22em] text-gray-600 mb-4">
                    Technical Workflow
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">

                    <span className="px-3 py-2 border border-white/10 rounded-md text-gray-400">
                      UPV
                    </span>

                    <span className="text-gray-700">→</span>

                    <span className="px-3 py-2 border border-white/10 rounded-md text-gray-400">
                      Statistical Analysis
                    </span>

                    <span className="text-gray-700">→</span>

                    <span className="px-3 py-2 border border-white/10 rounded-md text-gray-400">
                      ML Model
                    </span>

                    <span className="text-gray-700">→</span>

                    <span className="px-3 py-2 border border-white/10 rounded-md text-gray-400">
                      Structural Assessment
                    </span>

                  </div>

                </div>

              </div>


              {/* Project information */}
              <div
                className="
                  rounded-xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-6
                  h-fit
                "
              >

                <p className="text-[9px] uppercase tracking-[0.22em] text-gray-600 mb-5">
                  Project Details
                </p>

                <div className="space-y-5">

                  <div>
                    <p className="text-xs text-gray-600">
                      Discipline
                    </p>

                    <p className="mt-1 text-sm text-gray-300">
                      Civil / Structural Engineering
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">
                      Testing
                    </p>

                    <p className="mt-1 text-sm text-gray-300">
                      UPV · NDT
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">
                      Data
                    </p>

                    <p className="mt-1 text-sm text-gray-300">
                      45 Concrete Specimens
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">
                      Application
                    </p>

                    <p className="mt-1 text-sm text-gray-300">
                      Streamlit Web Application
                    </p>
                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                TECHNOLOGIES
            ================================================= */}

            <div className="mt-9 pt-7 border-t border-white/10">

              <p className="text-[9px] uppercase tracking-[0.22em] text-gray-600 mb-4">
                Technologies & Methods
              </p>

              <div className="flex flex-wrap gap-2">

                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="
                      px-3
                      py-1.5
                      text-[11px]
                      border
                      border-white/10
                      rounded-full
                      text-gray-400
                      hover:border-blue-400/30
                      hover:text-gray-300
                      transition-colors
                    "
                  >
                    {technology}
                  </span>
                ))}

              </div>

            </div>


            {/* =================================================
                LINKS
            ================================================= */}

            <div className="flex flex-wrap gap-3 mt-8">

              <a
                href="https://aishasv4-jajwvzswdnrskyxb2qfzau.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-5
                  py-2.5
                  bg-white
                  text-black
                  rounded-md
                  text-sm
                  font-medium
                  hover:bg-gray-200
                  transition
                "
              >
                Open AI-SHAS
                <span>↗</span>
              </a>

              <a
                href="#contact"
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-5
                  py-2.5
                  border
                  border-white/15
                  text-gray-300
                  rounded-md
                  text-sm
                  hover:border-white/35
                  hover:text-white
                  transition
                "
              >
                Discuss Project
              </a>

            </div>

          </div>

        </article>


        {/* =====================================================
            OTHER PROJECTS
        ===================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">


          {/* HIGHWAY */}
          <article
            className="
              group
              relative
              overflow-hidden
              rounded-xl
              border
              border-white/10
              bg-[#090c0f]/65
              backdrop-blur-sm
              transition-all
              duration-500
              hover:border-blue-400/25
              hover:-translate-y-1
            "
          >

            <div className="overflow-hidden">

              <img
                src="/images/site-paver.jpg"
                alt="Highway paving machine"
                className="
                  w-full
                  h-56
                  object-cover
                  opacity-80
                  group-hover:scale-[1.025]
                  transition-transform
                  duration-700
                "
              />

            </div>

            <div className="p-7">

              <div className="flex justify-between items-start gap-4">

                <div>

                  <span className="text-[9px] font-mono tracking-[0.2em] text-blue-300/50">
                    PROJECT / 02
                  </span>

                  <h3 className="mt-3 text-xl font-medium text-white">
                    National Highway Construction
                  </h3>

                </div>

                <span className="text-3xl font-light text-white/10">
                  02
                </span>

              </div>

              <p className="mt-2 text-sm text-gray-500">
                Site Engineering · Highway Infrastructure
              </p>

              <p className="mt-5 text-sm text-gray-400 leading-7">
                Practical exposure to bituminous paving operations, equipment
                handling, layer preparation, site execution, progress
                monitoring, and quality control during highway construction.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">

                <span className="px-3 py-1 text-[10px] border border-white/10 rounded-full text-gray-500">
                  Highway
                </span>

                <span className="px-3 py-1 text-[10px] border border-white/10 rounded-full text-gray-500">
                  Site Execution
                </span>

                <span className="px-3 py-1 text-[10px] border border-white/10 rounded-full text-gray-500">
                  Quality Control
                </span>

              </div>

            </div>

          </article>


          {/* BUILDING */}
          <article
            className="
              group
              relative
              overflow-hidden
              rounded-xl
              border
              border-white/10
              bg-[#090c0f]/65
              backdrop-blur-sm
              transition-all
              duration-500
              hover:border-blue-400/25
              hover:-translate-y-1
            "
          >

            <div className="overflow-hidden">

              <img
                src="/images/building-project.jpg"
                alt="Residential building project"
                className="
                  w-full
                  h-56
                  object-cover
                  opacity-80
                  group-hover:scale-[1.025]
                  transition-transform
                  duration-700
                "
              />

            </div>

            <div className="p-7">

              <div className="flex justify-between items-start gap-4">

                <div>

                  <span className="text-[9px] font-mono tracking-[0.2em] text-blue-300/50">
                    PROJECT / 03
                  </span>

                  <h3 className="mt-3 text-xl font-medium text-white">
                    Residential Building Design & Study
                  </h3>

                </div>

                <span className="text-3xl font-light text-white/10">
                  03
                </span>

              </div>

              <p className="mt-2 text-sm text-gray-500">
                Building Planning · RCC · Structural Interpretation
              </p>

              <p className="mt-5 text-sm text-gray-400 leading-7">
                Study of residential building planning, elevation design,
                structural considerations, RCC construction concepts, and
                engineering documentation.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">

                <span className="px-3 py-1 text-[10px] border border-white/10 rounded-full text-gray-500">
                  Building Planning
                </span>

                <span className="px-3 py-1 text-[10px] border border-white/10 rounded-full text-gray-500">
                  RCC
                </span>

                <span className="px-3 py-1 text-[10px] border border-white/10 rounded-full text-gray-500">
                  Structural
                </span>

              </div>

            </div>

          </article>

        </div>


        {/* Bottom annotation */}
        <div className="mt-12 flex items-center justify-center gap-4">

          <span className="h-px w-16 bg-white/10" />

          <span className="text-[8px] uppercase tracking-[0.25em] text-gray-700">
            Engineering · Research · Infrastructure
          </span>

          <span className="h-px w-16 bg-white/10" />

        </div>

      </div>
    </section>
  );
}