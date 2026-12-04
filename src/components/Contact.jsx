
import { motion } from "motion/react";
import doctorData from "../data/doctorData";

function Contact() {
  const phone = doctorData.contact.phone;
  const email = doctorData.contact.email;

  const contactItems = [
    {
      number: "01",
      title: "Phone",
      value: phone,
      description: "Contact directly by phone.",
      link: `tel:${phone}`,
      action: "Call Now",
    },
    {
      number: "02",
      title: "Email",
      value: email,
      description: "For professional enquiries.",
      link: `mailto:${email}`,
      action: "Send Email",
    },
    {
      number: "03",
      title: "Current Workplace",
      value: "Janasheba Hospital & Diagnostic Center",
      description: "Current professional workplace.",
      link: "https://janasheba.com/",
      action: "Visit Website",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[#F8F7F3] py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm uppercase tracking-[3px] text-amber-700 font-semibold">
            Get In Touch
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            Contact Information
          </h2>

          <p className="text-slate-600 leading-8 mt-5">
            For professional communication and enquiries,
            please use the contact information below.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-7">

          {contactItems.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{ y: -7 }}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
            >

              <div className="flex justify-between items-center mb-8">
                <span className="text-3xl font-bold text-amber-700">
                  {item.number}
                </span>

                <span
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-800 text-xl"
                >
                  {index === 0 ? "☎" : index === 1 ? "✉" : "⌖"}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="text-slate-800 font-medium mt-4 break-words">
                {item.value}
              </p>

              <p className="text-sm text-slate-500 mt-3 leading-6">
                {item.description}
              </p>

              <a
                href={item.link}
                target={index === 2 ? "_blank" : undefined}
                rel={index === 2 ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 mt-7 text-amber-800 font-semibold hover:text-amber-600 transition-colors"
              >
                {item.action}
                <span>→</span>
              </a>

            </motion.div>
          ))}

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 bg-[#172554] rounded-3xl px-8 py-12 md:px-14 md:py-14 text-center"
        >
          <p className="text-amber-300 uppercase tracking-[3px] text-xs font-semibold">
            Professional Communication
          </p>

          <h3 className="text-2xl md:text-3xl text-white font-bold mt-5">
            Let's Connect
          </h3>

          <p className="text-slate-300 max-w-xl mx-auto mt-4 leading-7">
            For professional enquiries, collaboration,
            or other communication, feel free to get in touch.
          </p>

          <a
            href={`mailto:${email}`}
            className="inline-block mt-8 bg-white text-[#172554] px-8 py-3 rounded-lg font-semibold hover:bg-amber-100 transition-colors duration-300"
          >
            Contact via Email
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
