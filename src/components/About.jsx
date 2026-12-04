
import { motion } from "motion/react";
import doctorData from "../data/doctorData";

function About() {
  const cards = [
    {
      title: "Qualification",
      heading: doctorData.qualification,
      description: doctorData.education[0].institution,
      detail: `Passing Year: ${doctorData.education[0].passingYear}`,
    },
    {
      title: "Experience",
      heading: "Medical Officer",
      description: doctorData.experience[0].hospital,
      detail: "Current Workplace",
    },
    {
      title: "Clinical Training",
      heading: "Internship",
      description: doctorData.internship.period,
      detail: "Medicine, Surgery & Obstetrics and Gynaecology",
    },
  ];

  return (
    <section id="about" className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm uppercase tracking-[3px] text-amber-700 font-semibold">
            About
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            Professional Overview
          </h2>

          <p className="text-slate-600 leading-8 mt-5">
            An overview of professional education, clinical
            training, and medical experience.
          </p>
        </motion.div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-3 gap-7">

          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{
                y: -8,
                transition: { duration: 0.25 },
              }}
              className="p-8 bg-[#F8F7F3] rounded-2xl border border-transparent hover:border-amber-200 hover:shadow-xl transition-shadow duration-300"
            >
              <p className="text-sm text-amber-700 font-semibold uppercase tracking-wider">
                {card.title}
              </p>

              <h3 className="text-xl font-bold text-slate-900 mt-4">
                {card.heading}
              </h3>

              <p className="text-slate-600 mt-3">
                {card.description}
              </p>

              <p className="text-slate-500 text-sm mt-2">
                {card.detail}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default About;
