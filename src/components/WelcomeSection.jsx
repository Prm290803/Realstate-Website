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
    <section id="overview" ref={sectionRef} className="relative w-full max-w-full overflow-hidden bg-[#f4efe8] px-5 py-20 text-[#231813] sm:px-6 md:min-h-screen md:px-12 md:py-24 lg:px-24 lg:py-28">
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(35,24,19,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,24,19,0.2) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-start gap-10 md:items-center">
        <motion.div
          className="col-span-12 min-w-0 md:col-span-5"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="h-px w-14 bg-accent-gold" />
            <span className="text-xs uppercase tracking-[0.24em] text-[#7b6242] sm:text-sm sm:tracking-[0.3em]">Project Overview</span>
          </div>

          <h2 className="text-3xl font-light leading-tight sm:text-4xl md:text-6xl">
            One project.
            <br />
            <span className="font-medium text-[#8b6d43]">Clearer story.</span>
          </h2>

          <p className="mt-6 max-w-xl break-words text-sm leading-7 text-[#5b4a3e] sm:text-base">{project.overview}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-[#cbb79c] bg-white/60 p-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b6d43] sm:text-xs sm:tracking-[0.25em]">Development Type</p>
              <p className="mt-2 text-base sm:text-lg">Residential township</p>
            </div>
            <div className="min-w-0 rounded-2xl border border-[#cbb79c] bg-white/60 p-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b6d43] sm:text-xs sm:tracking-[0.25em]">Best For</p>
              <p className="mt-2 text-base sm:text-lg">Families, investors, end users</p>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8b6d43]">Quick Connectivity</p>
            <div className="space-y-3">
              {connectivity.map((item) => (
                <div key={item.title} className="min-w-0 border-b border-[#d6c7b3] pb-3 text-sm">
                  <span className="block break-words text-[#5b4a3e]">{item.title}</span>
                  <span className="mt-1 block font-medium text-[#231813]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="col-span-12 min-w-0 md:col-span-7">
          <div className="relative w-full max-w-full pb-2 md:pb-10">
            <div className="pointer-events-none absolute inset-3 border border-[#cbb79c]/70 sm:inset-4 md:-inset-4" />
            <div className="welcome-image w-full overflow-hidden rounded-[2rem] shadow-2xl">
              <img src={project.overviewImage} alt={`${project.name} overview`} className="h-[320px] w-full object-cover sm:h-[420px] md:h-[520px] lg:h-[560px]" />
            </div>
            <motion.div
              className="mt-5 w-full max-w-full min-w-0 rounded-2xl border border-[#cbb79c] bg-[#231813] px-5 py-4 text-white shadow-xl sm:max-w-sm md:absolute md:-bottom-6 md:right-6 md:mt-0 md:w-auto md:max-w-xs md:px-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-accent-gold sm:text-xs sm:tracking-[0.3em]">Website Purpose</p>
              <p className="mt-2 break-words text-sm leading-6 text-white/80 md:max-w-xs">Show one scheme with stronger visuals, clearer plans, and a direct path to enquiry.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
