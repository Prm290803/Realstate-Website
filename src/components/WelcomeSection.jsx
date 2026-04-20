// import React, { useEffect, useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { project, connectivity } from '../data/projectContent';

// const WelcomeSection = () => {
//   const sectionRef = useRef(null);
//   const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         '.welcome-image',
//         { scale: 0.92, opacity: 0 },
//         {
//           scale: 1,
//           opacity: 1,
//           duration: 1.3,
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: 'top 80%',
//             end: 'bottom 60%',
//             scrub: 1,
//           },
//         }
//       );
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section id="overview" ref={sectionRef} className="relative w-full max-w-full overflow-hidden bg-[#f4efe8] px-5 py-20 text-[#231813] sm:px-6 md:min-h-screen md:px-12 md:py-24 lg:px-24 lg:py-28">
//       <div className="absolute inset-0 opacity-[0.04]">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage:
//               'linear-gradient(to right, rgba(35,24,19,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,24,19,0.2) 1px, transparent 1px)',
//             backgroundSize: '48px 48px',
//           }}
//         />
//       </div>

//       <div className="relative z-10 mx-auto grid w-full max-w-7xl min-w-0 grid-cols-12 items-start gap-10 md:items-center">
//         <motion.div
//           className="col-span-12 min-w-0 md:col-span-5"
//           initial={{ opacity: 0, x: -40 }}
//           animate={isInView ? { opacity: 1, x: 0 } : {}}
//           transition={{ duration: 0.8 }}
//         >
//           <div className="mb-5 flex min-w-0 flex-wrap items-center gap-3 sm:gap-4">
//             <div className="h-px w-14 bg-accent-gold" />
//             <span className="min-w-0 text-xs uppercase tracking-[0.2em] text-[#7b6242] sm:text-sm sm:tracking-[0.3em]">Project Overview</span>
//           </div>

//           <h2 className="max-w-[10ch] text-3xl font-light leading-tight sm:max-w-none sm:text-4xl md:text-6xl">
//             One project.
//             <br />
//             <span className="font-medium text-[#8b6d43]">Clearer story.</span>
//           </h2>

//           <p className="mt-6 max-w-xl break-words text-sm leading-7 text-[#5b4a3e] sm:text-base">{project.overview}</p>

//           <div className="mt-8 grid gap-4 sm:grid-cols-2">
//             <div className="min-w-0 rounded-2xl border border-[#cbb79c] bg-white/60 p-5">
//               <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b6d43] sm:text-xs sm:tracking-[0.25em]">Development Type</p>
//               <p className="mt-2 text-base sm:text-lg">Residential township</p>
//             </div>
//             <div className="min-w-0 rounded-2xl border border-[#cbb79c] bg-white/60 p-5">
//               <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b6d43] sm:text-xs sm:tracking-[0.25em]">Best For</p>
//               <p className="mt-2 text-base sm:text-lg">Families, investors, end users</p>
//             </div>
//           </div>

//           <div className="mt-8">
//             <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8b6d43]">Quick Connectivity</p>
//             <div className="space-y-3">
//               {connectivity.map((item) => (
//                 <div key={item.title} className="min-w-0 border-b border-[#d6c7b3] pb-3 text-sm">
//                   <span className="block break-words text-[#5b4a3e]">{item.title}</span>
//                   <span className="mt-1 block font-medium text-[#231813]">{item.value}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </motion.div>

//         <div className="col-span-12 min-w-0 md:col-span-7">
//           <div className="relative w-full max-w-full pb-2 md:pb-10">
//             <div className="pointer-events-none absolute inset-2 border border-[#cbb79c]/70 sm:inset-4 md:-inset-4" />
//             <div className="welcome-image w-full overflow-hidden rounded-[2rem] shadow-2xl">
//               <img src={project.overviewImage} alt={`${project.name} overview`} className="h-[320px] w-full object-cover sm:h-[420px] md:h-[520px] lg:h-[560px]" />
//             </div>
//             <motion.div
//               className="mt-5 w-full max-w-full min-w-0 rounded-2xl border border-[#cbb79c] bg-[#231813] px-5 py-4 text-white shadow-xl sm:max-w-sm md:absolute md:-bottom-6 md:right-6 md:mt-0 md:w-auto md:max-w-xs md:px-6"
//               initial={{ opacity: 0, y: 20 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: 0.4 }}
//             >
//               <p className="text-[11px] uppercase tracking-[0.24em] text-accent-gold sm:text-xs sm:tracking-[0.3em]">Website Purpose</p>
//               <p className="mt-2 break-words text-sm leading-6 text-white/80 md:max-w-xs">Show one scheme with stronger visuals, clearer plans, and a direct path to enquiry.</p>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WelcomeSection;


import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { project, connectivity } from '../data/projectContent';

const WelcomeSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.welcome-image',
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="overview" 
      ref={sectionRef} 
      className="relative w-full overflow-hidden bg-[#f4efe8] px-4 py-16 text-[#231813] sm:px-6 md:min-h-screen md:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(35,24,19,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,24,19,0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Mobile-first grid layout */}
        <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:gap-10 lg:gap-12">
          
          {/* Left Content Column */}
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Section Label */}
            <div className="mb-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="h-px w-10 sm:w-14 bg-[#cbb79c]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7b6242] sm:text-xs md:text-sm md:tracking-[0.3em]">
                Project Overview
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-light leading-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              One project.
              <br />
              <span className="font-medium text-[#8b6d43]">Clearer story.</span>
            </h2>

            {/* Description */}
            <p className="mt-4 text-sm leading-relaxed text-[#5b4a3e] sm:mt-5 sm:text-base md:mt-6 md:leading-7">
              {project.overview}
            </p>

            {/* Info Cards - Responsive grid */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:mt-8">
              <div className="rounded-xl border border-[#cbb79c] bg-white/60 p-4 sm:p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b6d43] sm:text-xs sm:tracking-[0.25em]">
                  Development Type
                </p>
                <p className="mt-1.5 text-sm font-medium sm:text-base md:mt-2 md:text-lg">
                  Residential township
                </p>
              </div>
              <div className="rounded-xl border border-[#cbb79c] bg-white/60 p-4 sm:p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b6d43] sm:text-xs sm:tracking-[0.25em]">
                  Best For
                </p>
                <p className="mt-1.5 text-sm font-medium sm:text-base md:mt-2 md:text-lg">
                  Families, investors, end users
                </p>
              </div>
            </div>

            {/* Connectivity Section */}
            <div className="mt-6 md:mt-8">
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#8b6d43] sm:text-xs sm:tracking-[0.35em]">
                Quick Connectivity
              </p>
              <div className="space-y-2 sm:space-y-3">
                {connectivity.map((item) => (
                  <div key={item.title} className="border-b border-[#d6c7b3] pb-2 sm:pb-3">
                    <span className="block text-xs text-[#5b4a3e] sm:text-sm">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#231813] sm:mt-1 sm:text-base">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Image Column */}
          <div className="md:col-span-7">
            <div className="relative w-full">
              {/* Image Container with Border Effect */}
              <div className="relative pb-2 sm:pb-3 md:pb-4">
                <div className="pointer-events-none absolute inset-1 border border-[#cbb79c]/70 sm:inset-2 md:inset-3 lg:inset-4" />
                <div className="welcome-image w-full overflow-hidden rounded-2xl sm:rounded-3xl md:rounded-[2rem] shadow-xl">
                  <img 
                    src={project.overviewImage} 
                    alt={`${project.name} overview`} 
                    className="h-[250px] w-full object-cover sm:h-[350px] md:h-[450px] lg:h-[520px] xl:h-[560px]"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Floating Card - Responsive positioning */}
              <motion.div
                className="mt-4 w-full rounded-xl border border-[#cbb79c] bg-[#231813] px-4 py-3 text-white shadow-xl sm:mt-5 sm:rounded-2xl sm:px-5 sm:py-4 md:absolute md:-bottom-4 md:right-4 md:mt-0 md:w-auto md:max-w-[280px] md:rounded-2xl lg:-bottom-6 lg:right-6 lg:max-w-xs lg:px-6 lg:py-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#cbb79c] sm:text-xs sm:tracking-[0.3em]">
                  Website Purpose
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:mt-2 sm:text-sm md:max-w-xs">
                  Show one scheme with stronger visuals, clearer plans, and a direct path to enquiry.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;