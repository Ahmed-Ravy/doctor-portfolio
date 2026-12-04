
// import { motion } from "motion/react";
// import doctorData from "../data/doctorData";

// const textContainer = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.16,
//     },
//   },
// };

// const textItem = {
//   hidden: {
//     opacity: 0,
//     y: 25,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.7,
//       ease: "easeOut",
//     },
//   },
// };

// function Hero() {
//   return (
//     <section id="home" className="bg-[#F8F7F3] min-h-[650px] flex items-center overflow-hidden">
//       <div className="max-w-7xl mx-auto px-6 py-20 w-full">

//         <div className="grid md:grid-cols-2 gap-16 items-center">

//           {/* Left Content */}
//           <motion.div
//             variants={textContainer}
//             initial="hidden"
//             animate="visible"
//           >
//             <motion.p
//               variants={textItem}
//               className="text-sm uppercase tracking-[3px] text-amber-700 font-semibold mb-5"
//             >
//               Medical Professional
//             </motion.p>

//             <motion.h1
//               variants={textItem}
//               className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight"
//             >
//               {doctorData.name}
//             </motion.h1>

//             <motion.h2
//               variants={textItem}
//               className="text-xl text-slate-600 mt-5"
//             >
//               {doctorData.designation}
//             </motion.h2>

//             <motion.p
//               variants={textItem}
//               className="text-slate-500 mt-2"
//             >
//               {doctorData.qualification}
//             </motion.p>

//             <motion.p
//               variants={textItem}
//               className="text-slate-600 leading-8 mt-7 max-w-lg"
//             >
//               Medical Officer with an MBBS qualification and clinical
//               internship experience across Medicine, Surgery, and
//               Obstetrics & Gynaecology.
//             </motion.p>

//             {/* Buttons */}
//             <motion.div
//               variants={textItem}
//               className="flex flex-wrap gap-4 mt-9"
//             >
//               <a
//                 href="#contact"
//                 className="bg-blue-950 text-white px-7 py-3 rounded-lg hover:bg-blue-900 hover:-translate-y-1 transition-all duration-300"
//               >
//                 Contact Me
//               </a>

//               <a
//                 href="#about"
//                 className="border border-slate-400 text-slate-800 px-7 py-3 rounded-lg hover:bg-white hover:-translate-y-1 transition-all duration-300"
//               >
//                 Explore Profile
//               </a>
//             </motion.div>

//             <motion.p
//               variants={textItem}
//               className="text-sm text-slate-500 mt-8"
//             >
//               BMDC Registration No: {doctorData.bmdcRegistration}
//             </motion.p>
//           </motion.div>

//           {/* Right Image */}
//           <motion.div
//             initial={{
//               opacity: 0,
//               x: 60,
//               scale: 0.95,
//             }}
//             animate={{
//               opacity: 1,
//               x: 0,
//               scale: 1,
//             }}
//             transition={{
//               duration: 1,
//               delay: 0.4,
//               ease: "easeOut",
//             }}
//             className="flex justify-center md:justify-end"
//           >
//             <div className="w-full max-w-md aspect-[4/5] overflow-hidden ">
//               <img
//                 src="/images/doctor-raj.png"
//                 alt={doctorData.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;



import { motion } from "motion/react";
import doctorData from "../data/doctorData";

const textContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const textItem = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function Hero() {
  return (
    <section
      id="home"
      className="bg-[#F8F7F3] min-h-[650px] flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={textItem}
              className="text-sm uppercase tracking-[3px] text-amber-700 font-semibold mb-5"
            >
              Medical Professional
            </motion.p>

            <motion.h1
              variants={textItem}
              className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight"
            >
              {doctorData.name}
            </motion.h1>

            <motion.h2
              variants={textItem}
              className="text-xl text-slate-600 mt-5"
            >
              {doctorData.designation}
            </motion.h2>

            <motion.p
              variants={textItem}
              className="text-slate-500 mt-2"
            >
              {doctorData.qualification}
            </motion.p>

            <motion.p
              variants={textItem}
              className="text-slate-600 leading-8 mt-7 max-w-lg"
            >
              Medical Officer with an MBBS qualification and clinical
              internship experience across Medicine, Surgery, and
              Obstetrics & Gynaecology.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={textItem}
              className="flex flex-wrap gap-4 mt-9"
            >
              <a
                href="#contact"
                className="bg-blue-950 text-white px-7 py-3 rounded-lg hover:bg-blue-900 hover:-translate-y-1 transition-all duration-300"
              >
                Contact Me
              </a>

              <a
                href="#about"
                className="border border-slate-400 text-slate-800 px-7 py-3 rounded-lg hover:bg-white hover:-translate-y-1 transition-all duration-300"
              >
                Explore Profile
              </a>
            </motion.div>

            <motion.p
              variants={textItem}
              className="text-sm text-slate-500 mt-8"
            >
              BMDC Registration No: {doctorData.bmdcRegistration}
            </motion.p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{
              opacity: 0,
              x: 60,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.4,
              ease: "easeOut",
            }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-full max-w-md aspect-[4/5] flex items-end justify-center">
              {/* Soft background glow */}
              <div
                className="absolute inset-x-6 top-10 bottom-4 rounded-full blur-2xl opacity-70 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(186,214,242,0.65) 0%, rgba(248,247,243,0) 72%)",
                }}
              />
              <img
                src="/images/doctor-raj.png"
                alt={`${doctorData.name} - Medical Officer`}
                className="relative z-10 w-full h-full object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;