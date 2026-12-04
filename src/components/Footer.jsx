
import { motion } from "motion/react";

function Footer() {
    const currentYear = new Date().getFullYear();

    const navigation = [
        { name: "Home", link: "#home" },
        { name: "About", link: "#about" },
        { name: "Education", link: "#education" },
        { name: "Experience", link: "#experience" },
        { name: "Contact", link: "#contact" },
    ];

    return (
        <footer className="bg-[#111C3A] text-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

                <div className="grid md:grid-cols-3 gap-12 pb-12">

                    {/* Doctor Information */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-2xl font-bold">
                            Dr. Tazammal Ahmed Raj
                        </p>

                        <p className="text-amber-300 mt-3">
                            Medical Officer | MBBS
                        </p>

                        <p className="text-slate-300 text-sm leading-7 mt-5 max-w-sm">
                            Professional portfolio showcasing academic
                            qualifications, clinical training, and
                            professional experience.
                        </p>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        <h3 className="text-lg font-semibold mb-6">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-4">
                            {navigation.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.link}
                                    className="text-slate-300 text-sm hover:text-amber-300 hover:translate-x-1 transition-all duration-300 w-fit"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h3 className="text-lg font-semibold mb-6">
                            Contact
                        </h3>

                        <p className="text-slate-300 text-sm leading-7">
                            Janasheba Hospital & Diagnostic Center
                        </p>

                        <a
                            href="tel:01750842877"
                            className="block text-slate-300 text-sm mt-4 hover:text-amber-300 transition-colors"
                        >
                            01750842877
                        </a>

                        <a
                            href="https://janasheba.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-amber-300 text-sm mt-4 hover:text-white transition-colors"
                        >
                            Hospital Website →
                        </a>
                    </motion.div>

                </div>

                {/* Divider */}
                <div className="border-t border-slate-700 pt-7">

                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                        <p className="text-slate-400 text-xs text-center">
                            © {currentYear} Dr. Tazammal Ahmed Raj.
                            All rights reserved.
                        </p>

                        <a
                            href="#home"
                            className="text-sm text-slate-300 hover:text-amber-300 transition-colors"
                        >
                            Back to Top ↑
                        </a>

                    </div>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
