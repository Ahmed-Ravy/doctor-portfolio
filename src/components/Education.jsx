
import { motion } from "motion/react";

const educationData = [
  {
    category: "Academic Qualification",
    title: "MBBS (DU), CMU",
    institution: "Marks Medical College",
    period: "Passing Year: 2024",
    description:
      "Completed clinical rotations in Medicine (19 weeks), Surgery (19 weeks), and Obstetrics & Gynaecology (14 weeks).",
    icon: "01",
  },
  {
    category: "Clinical Training",
    title: "Compulsory Internship",
    institution: "Clinical Internship",
    period: "June 2024 – June 2025",
    description:
      "Clinical internship experience across Medicine, Surgery, and Obstetrics & Gynaecology.",
    icon: "02",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="bg-white py-24 overflow-hidden"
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
            Academic Background
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            Education & Training
          </h2>

          <p className="text-slate-600 leading-8 mt-5">
            Academic qualifications and clinical training
            that form the foundation of professional practice.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {educationData.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{
                opacity: 0,
                y: 45,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              whileHover={{
                y: -7,
                transition: { duration: 0.25 },
              }}
              className="bg-[#F8F7F3] rounded-2xl p-8 md:p-10 border border-transparent hover:border-amber-200 hover:shadow-xl transition-shadow duration-300"
            >

              {/* Card Number */}
              <div className="flex items-center justify-between mb-8">

                <span className="text-amber-700 font-bold text-3xl">
                  {item.icon}
                </span>

                <span className="text-xs uppercase tracking-wider font-semibold text-amber-800 bg-amber-100 px-4 py-2 rounded-full">
                  {item.category}
                </span>

              </div>

              {/* Card Content */}
              <h3 className="text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="text-amber-800 font-semibold mt-4">
                {item.institution}
              </p>

              <p className="text-sm text-slate-500 mt-3">
                {item.period}
              </p>

              <div className="w-12 h-[2px] bg-amber-600 my-6" />

              <p className="text-slate-600 leading-8">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Education;
