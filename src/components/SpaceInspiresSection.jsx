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

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scheme" ref={containerRef} className="relative h-[100vh] overflow-hidden bg-gradient-to-b from-primary-dark via-primary-dark/95 to-primary-dark">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="mb-16 px-6 text-center md:px-12">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-accent-gold">Project Scheme</p>
          <h2 className="text-4xl font-light text-white md:text-7xl">Walk through the master plan</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            This section is designed like a scheme presentation: entry sequence, green spine, clubhouse, and tower positioning in one horizontal visual narrative.
          </p>
        </div>

        <div ref={sliderRef} className="flex gap-6 px-8 md:px-16 will-change-transform">
          {[...schemeHighlights, ...schemeHighlights].map((card, idx) => (
            <motion.div
              key={`${card.id}-${idx}`}
              className="group h-auto w-[300px] flex-shrink-0 cursor-pointer md:w-[420px]"
              whileHover={{ y: -15 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-110 md:h-[480px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute left-0 top-0 m-6 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/80 backdrop-blur-md">
                  Zone {String((idx % schemeHighlights.length) + 1).padStart(2, '0')}
                </div>
                <div className="absolute bottom-0 left-0 p-7 text-white">
                  <h3 className="text-2xl font-light tracking-wide md:text-3xl">{card.title}</h3>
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
