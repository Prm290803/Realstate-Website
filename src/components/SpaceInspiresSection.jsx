import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { schemeHighlights } from '../data/projectContent';

const SpaceInspiresSection = () => {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    let ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        gsap.to(sliderRef.current, {
          x: '-50%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 1,
            anticipatePin: 1
          }
        });
      });

      return () => mm.revert();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scheme" ref={containerRef} className="relative overflow-hidden bg-gradient-to-b from-primary-dark via-primary-dark/95 to-primary-dark md:h-[100vh]">
      <div className="flex flex-col justify-center overflow-hidden py-20 md:sticky md:top-0 md:h-screen md:py-0">
        <div className="mb-10 px-5 text-center sm:px-6 md:mb-16 md:px-12">
          <p className="mb-4 text-sm uppercase tracking-[0.32em] text-accent-gold md:tracking-[0.4em]">Project Scheme</p>
          <h2 className="text-3xl font-light text-white sm:text-4xl md:text-7xl">Walk through the master plan</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            This section is designed like a scheme presentation: entry sequence, green spine, clubhouse, and tower positioning in one horizontal visual narrative.
          </p>
        </div>

        <div ref={sliderRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:px-6 md:gap-6 md:overflow-visible md:px-16 md:pb-0 md:will-change-transform">
          {[...schemeHighlights, ...schemeHighlights].map((card, idx) => (
            <motion.div
              key={`${card.id}-${idx}`}
              className="group h-auto w-[84vw] max-w-[300px] flex-shrink-0 snap-center cursor-pointer sm:max-w-[360px] md:w-[420px] md:max-w-none"
              whileHover={{ y: -15 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[360px] md:h-[480px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute left-0 top-0 m-4 rounded-full border border-white/20 bg-black/25 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white/80 backdrop-blur-md sm:m-6 sm:px-4 sm:text-[11px] sm:tracking-[0.3em]">
                  Zone {String((idx % schemeHighlights.length) + 1).padStart(2, '0')}
                </div>
                <div className="absolute bottom-0 left-0 p-5 text-white sm:p-7">
                  <h3 className="text-xl font-light tracking-wide sm:text-2xl md:text-3xl">{card.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-300">{card.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpaceInspiresSection;
