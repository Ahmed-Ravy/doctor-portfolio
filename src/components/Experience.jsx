
import { motion } from "motion/react";

const experienceData = [
  {
    hospital: "Janasheba Hospital & Diagnostic Center",
    position: "Medical Officer",
    duration: "Current Position",
    status: "Current",
    description:
      "Currently serving as a Medical Officer at Janasheba Hospital & Diagnostic Center.",
  },
  {
    hospital: "Royal Multispeciality Hospital",
    position: "Medical Officer",
    duration: "6 Months",
    status: "Previous",
    description:
      "Served as a Medical Officer for six months, gaining professional experience in a hospital setting.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#F8F7F3] py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm uppercase tracking-[3px] text-amber-700 font-semibold">
            Career Journey
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            Professional Experience
          </h2>

          <p className="text-slate-600 leading-8 mt-5">
            An overview of professional appointments and
            hospital experience.
          </p>
        </motion.div>

        {/* Centered Timeline */}
        <div className="relative max-w-5xl mx-auto">

          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-amber-200 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-20">

            {experienceData.map((item, index) => (
              <div
                key={item.hospital}
                className="relative grid md:grid-cols-2 md:gap-16"
              >

                {/* Center Timeline Dot */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.2,
                  }}
                  className="absolute left-4 md:left-1/2 top-8 -translate-x-1/2 z-10 w-6 h-6 rounded-full bg-amber-700 border-4 border-[#F8F7F3] shadow-md"
                />

                {/* Experience Card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: index === 0 ? 40 : -40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  className={`ml-10 md:ml-0 ${index === 0
                      ? "md:col-start-2"
                      : "md:col-start-1 md:row-start-1"
                    }`}
                >
                  <motion.div
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.25 },
                    }}
                    className="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
                  >

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

                      <span
                        className={`text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full ${item.status === "Current"
                            ? "bg-green-50 text-green-700"
                            : "bg-slate-100 text-slate-600"
                          }`}
                      >
                        {item.status === "Current"
                          ? "Current Position"
                          : "Previous Experience"}
                      </span>

                      <span className="text-sm text-slate-500 font-medium">
                        {item.duration}
                      </span>

                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                      {item.position}
                    </h3>

                    <p className="text-amber-800 font-semibold mt-3">
                      {item.hospital}
                    </p>

                    <p className="text-slate-600 leading-7 mt-4">
                      {item.description}
                    </p>

                  </motion.div>
                </motion.div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;
