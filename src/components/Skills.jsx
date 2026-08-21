export default function Skills() {
  const skillGroups = [
    {
      number: "01",
      title: "Engineering",
      subtitle: "CORE DISCIPLINES",
      skills: [
        "Structural Analysis",
        "Construction Management",
        "Highway Engineering",
        "Quantity & Quality Control",
      ],
    },
    {
      number: "02",
      title: "Design & BIM",
      subtitle: "DIGITAL WORKFLOW",
      skills: [
        "AutoCAD",
        "STAAD.Pro",
        "Revit",
        "Structural Modelling",
      ],
    },
    {
      number: "03",
      title: "Technical",
      subtitle: "ENGINEERING TOOLS",
      skills: [
        "MS Excel",
        "Engineering Documentation",
        "Project Development",
        "Technical Analysis",
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-12 bg-blue-400/70" />

            <span className="text-xs uppercase tracking-[0.22em] text-blue-300/70">
              Technical Skills
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] text-white">
                Tools. Knowledge. Execution.
              </h2>

              <p className="mt-5 max-w-2xl text-gray-400 leading-7">
                A combination of core civil engineering knowledge and
                digital tools used to analyse, design, document, and
                execute engineering projects.
              </p>
            </div>

            <div className="hidden md:block text-right">
              <span className="text-[9px] tracking-[0.25em] text-gray-600">
                TECHNICAL PROFILE
              </span>
              <p className="mt-2 text-xs text-gray-500 font-mono">
                SKL / 03
              </p>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="
                group relative
                rounded-xl
                border border-white/10
                bg-[#0a0d10]/70
                backdrop-blur-sm
                p-7
                overflow-hidden
                transition-all duration-500
                hover:border-blue-400/30
                hover:-translate-y-1
              "
            >

              {/* Technical corner */}
              <div className="absolute top-0 left-0 w-14 h-px bg-blue-400/60 transition-all duration-500 group-hover:w-24" />

              <div className="absolute top-0 left-0 h-14 w-px bg-blue-400/60" />

              {/* Number */}
              <div className="flex items-start justify-between">

                <span className="text-4xl font-light text-white/10 group-hover:text-blue-400/20 transition-colors">
                  {group.number}
                </span>

                <span className="text-[8px] tracking-[0.25em] text-gray-600">
                  {group.subtitle}
                </span>

              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-medium text-white">
                {group.title}
              </h3>

              <div className="mt-4 h-px w-full bg-white/10" />

              {/* Skills */}
              <div className="mt-6 space-y-4">

                {group.skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400/60 group-hover:bg-blue-400 transition-colors" />

                    <span className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">
                      {skill}
                    </span>

                    <span className="ml-auto text-[9px] font-mono text-gray-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}

              </div>

              {/* Bottom engineering line */}
              <div className="absolute bottom-0 right-0 w-20 h-px bg-white/5 group-hover:bg-blue-400/30 transition-colors" />

            </div>
          ))}

        </div>

        {/* Bottom capability strip */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#0a0d10]/50 backdrop-blur-sm px-6 py-5">

          <div className="flex flex-col md:flex-row md:items-center gap-5">

            <span className="text-[9px] tracking-[0.25em] text-gray-600 whitespace-nowrap">
              ENGINEERING WORKFLOW
            </span>

            <div className="hidden md:block h-px flex-1 bg-white/10" />

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500">
              <span>ANALYSE</span>
              <span>→</span>
              <span>DESIGN</span>
              <span>→</span>
              <span>MODEL</span>
              <span>→</span>
              <span>DOCUMENT</span>
              <span>→</span>
              <span>EXECUTE</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}