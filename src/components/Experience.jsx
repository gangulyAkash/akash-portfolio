export default function Experience() {
  const experiences = [
    {
      number: "01",
      period: "OCT 2025 — JAN 2026",
      role: "Civil Engineer Intern",
      company: "Maity Innovation Pvt. Ltd.",
      description:
        "Worked on construction supervision and quality assurance activities, with exposure to structural analysis, technical documentation, and engineering software.",
      points: [
        "Construction supervision and site coordination",
        "Quality assurance and execution monitoring",
        "Technical engineering documentation",
        "AutoCAD, STAAD.Pro and Revit",
      ],
    },

    {
      number: "02",
      period: "JUN 2025 — JUL 2025",
      role: "Site Engineer Intern",
      company: "Ashoka Buildcon Pvt. Ltd. (NHAI)",
      description:
        "Gained practical site exposure on a 63 km NHAI highway construction project, supporting construction activities, progress monitoring, and quality checks.",
      points: [
        "Highway construction site activities",
        "Construction scheduling and progress tracking",
        "Site inspections and measurements",
        "Material quality checks",
      ],
    },

    {
      number: "03",
      period: "JUL 2024",
      role: "Civil Engineer Intern",
      company: "Bijoy Developer",
      description:
        "Assisted with site assessments, engineering documentation, and project coordination for a G+13 residential building development.",
      points: [
        "Residential building site exposure",
        "Site assessment and inspection",
        "Engineering documentation",
        "Project coordination",
      ],
    },
  ];

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">

          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-12 bg-blue-400/70" />

            <span className="text-xs uppercase tracking-[0.22em] text-blue-300/70">
              Experience
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

            <div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] text-white">
                Experience in practice.
              </h2>

              <p className="mt-5 max-w-2xl text-gray-400 leading-7">
                Practical engineering experience gained through internships
                across construction, infrastructure, site execution, and
                residential development.
              </p>
            </div>

            <div className="hidden md:block text-right">
              <span className="text-[9px] tracking-[0.25em] text-gray-600">
                PROFESSIONAL RECORD
              </span>

              <p className="mt-2 text-xs text-gray-500 font-mono">
                EXP / 04
              </p>
            </div>

          </div>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Timeline line */}
          <div
            className="
              absolute
              left-[19px]
              top-0
              bottom-0
              w-px
              bg-white/10
              md:left-1/2
              md:-translate-x-1/2
            "
          />

          <div className="space-y-12">

            {experiences.map((experience, index) => (
              <div
                key={experience.number}
                className={`
                  relative
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  gap-8
                  ${index % 2 === 1
                    ? "md:[&>div:first-child]:order-2"
                    : ""}
                `}
              >

                {/* Timeline node */}
                <div
                  className="
                    absolute
                    left-[14px]
                    top-7
                    md:left-1/2
                    md:-translate-x-1/2
                    w-3
                    h-3
                    rounded-full
                    border
                    border-blue-400/70
                    bg-[#08090a]
                    shadow-[0_0_18px_rgba(96,165,250,0.25)]
                    z-10
                  "
                />

                {/* Experience Card */}
                <div
                  className={`
                    pl-12
                    md:pl-0
                    ${index % 2 === 0
                      ? "md:pr-12"
                      : "md:pl-12"}
                  `}
                >

                  <div
                    className="
                      group
                      relative
                      rounded-xl
                      border
                      border-white/10
                      bg-[#0a0d10]/70
                      backdrop-blur-sm
                      p-7
                      overflow-hidden
                      transition-all
                      duration-500
                      hover:border-blue-400/30
                      hover:-translate-y-1
                    "
                  >

                    {/* Technical corner */}
                    <div
                      className="
                        absolute
                        top-0
                        left-0
                        w-16
                        h-px
                        bg-blue-400/60
                        group-hover:w-28
                        transition-all
                        duration-500
                      "
                    />

                    <div
                      className="
                        absolute
                        top-0
                        left-0
                        h-16
                        w-px
                        bg-blue-400/60
                      "
                    />

                    {/* Header */}
                    <div className="flex items-start justify-between gap-5">

                      <div>

                        <span className="text-[9px] uppercase tracking-[0.22em] text-blue-300/60">
                          {experience.period}
                        </span>

                        <h3 className="mt-3 text-xl font-medium text-white">
                          {experience.role}
                        </h3>

                        <p className="mt-1 text-sm text-gray-400">
                          {experience.company}
                        </p>

                      </div>

                      <span
                        className="
                          text-4xl
                          font-light
                          text-white/10
                          group-hover:text-blue-400/20
                          transition-colors
                        "
                      >
                        {experience.number}
                      </span>

                    </div>

                    {/* Divider */}
                    <div className="mt-6 h-px bg-white/10" />

                    {/* Description */}
                    <p className="mt-6 text-sm leading-7 text-gray-400">
                      {experience.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mt-6 space-y-3">

                      {experience.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-3"
                        >

                          <span
                            className="
                              h-1.5
                              w-1.5
                              rounded-full
                              bg-blue-400/60
                              group-hover:bg-blue-400
                              transition-colors
                            "
                          />

                          <span className="text-sm text-gray-400">
                            {point}
                          </span>

                        </div>
                      ))}

                    </div>

                    {/* Footer */}
                    <div className="mt-7 flex items-center gap-3">

                      <span className="text-[8px] tracking-[0.2em] text-gray-700">
                        INTERNSHIP
                      </span>

                      <span className="h-px w-12 bg-white/10" />

                      <span className="text-[8px] tracking-[0.2em] text-gray-700">
                        CIVIL ENGINEERING
                      </span>

                    </div>

                  </div>

                </div>

                {/* Empty timeline side */}
                <div className="hidden md:block" />

              </div>
            ))}

          </div>
        </div>

        {/* Fresher note */}
        <div className="mt-10 text-center">
          <p className="text-xs tracking-[0.18em] uppercase text-gray-600">
            Early Career · Civil Engineering · Internship Experience
          </p>
        </div>

      </div>
    </section>
  );
}