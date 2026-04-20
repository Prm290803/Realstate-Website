
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { project } from '../data/projectContent';

const navItems = [
  { name: 'About', href: '/about', internal: true },
  { name: 'Overview', href: '#overview' },
  { name: 'Scheme', href: '#scheme' },
  { name: 'Amenities', href: '#amenities' },
  { name: 'Residences', href: '/apartments', internal: true },
  { name: 'Contact', href: '#contact' },
];

const HeroSection = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const navRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current.children,
        { y: 90, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.18, ease: 'power3.out' }
      );
      gsap.fromTo(
        navRef.current.children,
        { y: -18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, delay: 0.35 }
      );
      gsap.fromTo(ctaRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.9 });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-section relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-primary-dark z-10" />
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay z-20" />
        <img src={project.heroImage} alt={project.name} className="parallax-bg h-full w-full object-cover scale-105" />
      </div>

      <div className="relative z-30 px-5 pt-6 sm:px-6 md:px-12 lg:px-24">
        <div ref={navRef} className="flex flex-col gap-4 border-b border-white/10 pb-5 text-[11px] tracking-[0.18em] text-gray-200/80 uppercase sm:text-sm md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-6 md:pb-6 md:tracking-[0.2em]">
          <div className="font-medium text-white">{project.name}</div>
          <div className="flex flex-wrap gap-x-4 gap-y-3 md:justify-end md:gap-5">
            {navItems.map((item) =>
              item.internal ? (
                <Link key={item.name} to={item.href} className="transition-colors hover:text-accent-gold">
                  {item.name}
                </Link>
              ) : (
                <a key={item.name} href={item.href} className="transition-colors hover:text-accent-gold">
                  {item.name}
                </a>
              )
            )}
          </div>
        </div>
      </div>

      <div className="relative z-30 flex min-h-[calc(100vh-84px)] items-center px-5 pb-18 pt-12 sm:px-6 md:min-h-[calc(100vh-88px)] md:px-12 md:pb-16 md:pt-0 lg:px-24">
        <div className="max-w-6xl">
          <div ref={textRef}>
            <p className="mb-5 text-[11px] uppercase tracking-[0.32em] text-accent-gold sm:text-sm sm:tracking-[0.45em]">{project.tag}</p>
            <h1 className="max-w-[11ch] text-[clamp(3.7rem,15vw,7rem)] leading-[0.9] font-light tracking-[-0.06em] text-white md:max-w-none md:text-[6vw]">
              {project.headline[0]}
            </h1>
            <h1 className="mt-[-0.45rem] text-[clamp(3.7rem,15vw,7rem)] leading-[0.9] font-semibold tracking-[-0.06em] text-white sm:mt-[-0.7rem] md:mt-[-2rem] md:ml-[12%] md:text-[6vw]">
              <span className="bg-gradient-to-r from-white via-accent-gold to-white bg-clip-text text-transparent">
                {project.headline[1]}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7 md:mt-8 md:text-lg">{project.subheadline}</p>
          </div>

          <div ref={ctaRef} className="mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
            <div className="grid gap-4 text-sm text-gray-300 sm:grid-cols-2 sm:gap-6">
              <div className="border-l-2 border-accent-gold pl-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gray-400 sm:tracking-[0.3em]">Location</p>
                <p className="mt-1 text-white">{project.location}</p>
              </div>
              <div className="border-l-2 border-accent-gold pl-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gray-400 sm:tracking-[0.3em]">Project Status</p>
                <p className="mt-1 text-white">{project.year}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <motion.a
                href="#scheme"
                className="rounded-full border border-accent-gold bg-accent-gold/15 px-6 py-3.5 text-center text-xs font-medium tracking-[0.16em] text-white uppercase backdrop-blur-md sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.18em]"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                View Project Scheme
              </motion.a>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/apartments"
                  className="inline-flex w-full justify-center rounded-full border border-white/20 px-6 py-3.5 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-accent-gold hover:text-accent-gold sm:w-auto sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.18em]"
                >
                  Explore Units
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 opacity-60 md:flex">
        <span className="text-[10px] tracking-[0.35em] text-white uppercase">Scroll</span>
        <div className="h-16 w-px bg-white/50" />
      </div>
    </section>
  );
};

export default HeroSection;
