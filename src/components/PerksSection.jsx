// // src/components/PerksSection.jsx
// import React from 'react';
// import { motion } from 'framer-motion';
// import { connectivity, project } from '../data/projectContent';

// const perks = [
//   { title: 'Single project focus', desc: 'Everything on the website supports one scheme, so buyers do not get distracted.' },
//   { title: 'Sales ready structure', desc: 'Master plan, amenities, unit mix, and enquiry CTAs are placed in the right order.' },
//   { title: 'Stronger trust signals', desc: 'Location, floor plans, and live project stats make the offer easier to understand.' },
//   { title: 'Builder friendly updates', desc: 'You can change unit data, pricing, and media without redesigning the whole page.' },
// ];

// const PerksSection = () => {
//   return (
//     <section className="min-h-screen w-full max-w-full overflow-hidden bg-white px-5 py-20 text-primary-dark sm:px-6 md:px-12 md:py-24 lg:px-24 lg:py-32">
//       <div className="mx-auto grid w-full max-w-7xl min-w-0 grid-cols-12 gap-10 lg:gap-12">
//         <div className="col-span-12 min-w-0 md:col-span-5">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <div className="mb-6 flex min-w-0 flex-wrap items-center gap-3">
//               <div className="h-px w-12 bg-accent-gold"></div>
//               <span className="text-xs tracking-[0.22em] text-accent-gold sm:text-sm sm:tracking-wider">THE PERKS OF LIVING</span>
//             </div>
//             <h2 className="max-w-[11ch] text-3xl font-light leading-tight text-primary-dark sm:max-w-none sm:text-5xl md:text-6xl">
//               Built for project
//               <br />
//               presentation and conversion
//             </h2>
//             <div className="mt-12 space-y-8">
//               {perks.map((perk, idx) => (
//                 <motion.div 
//                   key={idx}
//                   className="group flex min-w-0 items-start gap-4"
//                   initial={{ opacity: 0, x: -30 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   transition={{ delay: idx * 0.1 }}
//                 >
//                   <div className="w-1 h-12 bg-accent-gold group-hover:h-16 transition-all duration-300"></div>
//                   <div className="min-w-0">
//                     <h3 className="break-words text-xl font-medium tracking-wide">{perk.title}</h3>
//                     <p className="mt-1 break-words text-sm text-gray-500">{perk.desc}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         <div className="relative col-span-12 min-w-0 md:col-span-7">
//           <motion.div 
//             className="relative w-full overflow-hidden rounded-3xl shadow-2xl"
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8 }}
//           >
//             <img
//               src={project.masterplanImage}
//               alt={`${project.name} project view`}
//               className="h-[320px] w-full object-cover sm:h-[440px] md:h-[600px]"
//             />
//             <div className="absolute inset-0 bg-linear-to-t from-white/20 via-transparent to-transparent"></div>
//           </motion.div>
//           <motion.div 
//             className="mt-5 w-full max-w-full min-w-0 rounded-xl bg-white/90 p-5 shadow-xl backdrop-blur-xl sm:max-w-[280px] md:absolute md:-bottom-6 md:-left-6 md:mt-0 md:max-w-[250px]"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//           >
//             <p className="text-accent-gold text-xs tracking-wider">LOCATION SNAPSHOT</p>
//             <div className="mt-2 space-y-2">
//               {connectivity.slice(0, 3).map((item) => (
//                 <div key={item.title} className="min-w-0 text-sm text-primary-dark">
//                   <span className="block break-words">{item.title}</span>
//                   <span className="mt-1 block font-medium">{item.value}</span>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PerksSection;



// src/components/PerksSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { connectivity, project } from '../data/projectContent';

const perks = [
  { title: 'Single project focus', desc: 'Everything on the website supports one scheme, so buyers do not get distracted.' },
  { title: 'Sales ready structure', desc: 'Master plan, amenities, unit mix, and enquiry CTAs are placed in the right order.' },
  { title: 'Stronger trust signals', desc: 'Location, floor plans, and live project stats make the offer easier to understand.' },
  { title: 'Builder friendly updates', desc: 'You can change unit data, pricing, and media without redesigning the whole page.' },
];

const PerksSection = () => {
  return (
    <section className="w-full overflow-hidden bg-white px-4 py-16 text-[#231813] sm:px-6 md:px-8 md:py-20 lg:px-12 lg:py-24 xl:py-32">
      <div className="mx-auto w-full max-w-7xl">
        {/* Mobile-first flex layout, grid for desktop */}
        <div className="flex flex-col gap-10 md:grid md:grid-cols-12 md:gap-8 lg:gap-12">
          
          {/* Left Content Column */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Section Label */}
              <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5 md:mb-6">
                <div className="h-px w-8 bg-[#cbb79c] sm:w-10 md:w-12" />
                <span className="text-[10px] tracking-[0.2em] text-[#cbb79c] sm:text-xs md:text-sm md:tracking-[0.22em]">
                  THE PERKS OF LIVING
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl font-light leading-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                Built for project
                <br />
                presentation and conversion
              </h2>

              {/* Perks List */}
              <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-7 md:mt-12 md:space-y-8">
                {perks.map((perk, idx) => (
                  <motion.div 
                    key={idx}
                    className="group flex items-start gap-3 sm:gap-4"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="h-10 w-0.5 bg-[#cbb79c] group-hover:h-12 transition-all duration-300 sm:h-12 sm:group-hover:h-16" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-medium tracking-wide sm:text-lg md:text-xl">
                        {perk.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm md:mt-1.5">
                        {perk.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Image Column */}
          <div className="relative md:col-span-7">
            {/* Image Container */}
            <motion.div 
              className="relative w-full overflow-hidden rounded-2xl shadow-xl sm:rounded-3xl md:shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src={project.masterplanImage}
                alt={`${project.name} project view`}
                className="h-[240px] w-full object-cover sm:h-[360px] md:h-[480px] lg:h-[560px] xl:h-[600px]"
                loading="lazy"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Card - Responsive positioning */}
            <motion.div 
              className="mt-4 w-full rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-xl sm:mt-5 sm:rounded-2xl sm:p-5 md:absolute md:-bottom-5 md:left-4 md:mt-0 md:w-auto md:min-w-[240px] md:max-w-[260px] md:rounded-xl lg:-bottom-6 lg:left-6 lg:min-w-[260px] lg:max-w-[280px] lg:p-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p className="text-[10px] font-medium tracking-wider text-[#cbb79c] sm:text-xs">
                LOCATION SNAPSHOT
              </p>
              <div className="mt-2 space-y-2 sm:mt-3 sm:space-y-2.5">
                {connectivity.slice(0, 3).map((item) => (
                  <div key={item.title} className="text-xs text-[#231813] sm:text-sm">
                    <span className="block text-gray-600 sm:text-xs">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block font-medium sm:mt-1">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerksSection;