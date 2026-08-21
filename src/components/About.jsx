export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-12 bg-blue-400/70" />

            <span className="text-xs uppercase tracking-[0.22em] text-blue-300/70">
              About
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] text-white">
            Engineering with purpose.
          </h2>

          <p className="mt-5 max-w-2xl text-gray-400 leading-7">
            A civil engineering professional focused on practical execution,
            structural understanding, and modern engineering workflows.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8">

          {/* About Card */}
          <div className="relative rounded-xl border border-white/10 bg-[#0a0d10]/75 backdrop-blur-sm p-7 md:p-9 overflow-hidden">

            {/* Technical corner */}
            <div className="absolute top-0 left-0 w-16 h-px bg-blue-400/70" />
            <div className="absolute top-0 left-0 h-16 w-px bg-blue-400/70" />

            <div className="absolute top-5 right-6 text-[9px] tracking-[0.25em] text-gray-600">
              PROFILE / 01
            </div>

            <h3 className="text-xl font-medium text-white mb-6">
              Civil Engineering Profile
            </h3>

            <div className="space-y-5 text-[15px] leading-7 text-gray-400">
              <p>
                I am a Civil Engineering graduate with practical exposure to
                construction supervision, highway projects, structural
                analysis, and quality control.
              </p>

              <p>
                My engineering interests combine traditional civil engineering
                principles with modern digital workflows such as CAD, BIM,
                structural modelling, and project development.
              </p>

              <p>
                I enjoy working on engineering problems where design,
                analysis, field execution, and technology come together to
                produce practical solutions.
              </p>
            </div>

            {/* Bottom technical information */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-5">

              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-gray-600">
                  Discipline
                </p>
                <p className="mt-2 text-sm text-gray-300">
                  Civil
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-gray-600">
                  Focus
                </p>
                <p className="mt-2 text-sm text-gray-300">
                  Structural
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-gray-600">
                  Workflow
                </p>
                <p className="mt-2 text-sm text-gray-300">
                  BIM / CAD
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-gray-600">
                  Approach
                </p>
                <p className="mt-2 text-sm text-gray-300">
                  Practical
                </p>
              </div>

            </div>
          </div>

          {/* Right Technical Card */}
          <div className="grid grid-cols-1 gap-8">

            {/* Engineering Philosophy */}
            <div className="relative rounded-xl border border-white/10 bg-[#0a0d10]/70 backdrop-blur-sm p-7 overflow-hidden">

              <div className="absolute top-0 right-0 w-20 h-px bg-blue-400/50" />

              <span className="text-[9px] tracking-[0.25em] text-gray-600">
                ENGINEERING / 02
              </span>

              <h3 className="mt-5 text-lg font-medium text-white">
                Engineering Philosophy
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Accuracy in design, clarity in execution, and continuous
                improvement through technology.
              </p>

            </div>

            {/* Core Areas */}
            <div className="relative rounded-xl border border-white/10 bg-[#0a0d10]/70 backdrop-blur-sm p-7 overflow-hidden">

              <span className="text-[9px] tracking-[0.25em] text-gray-600">
                CORE AREAS / 03
              </span>

              <div className="mt-6 space-y-4">

                {[
                  "Construction & Site Supervision",
                  "Structural Analysis & Design",
                  "Highway Engineering",
                  "CAD / BIM Workflows",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 group"
                  >
                    <span className="text-[10px] text-blue-400/60 font-mono">
                      0{index + 1}
                    </span>

                    <span className="h-px w-5 bg-white/10 group-hover:w-8 group-hover:bg-blue-400/60 transition-all duration-300" />

                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                      {item}
                    </span>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}