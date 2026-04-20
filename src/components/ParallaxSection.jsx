// src/components/ParallaxSection.jsx
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { project } from '../data/projectContent';

const ParallaxSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[65vh] min-h-[420px] overflow-hidden md:h-[80vh]">
      <div className="absolute inset-0">
        <img
          src={project.locationImage}
          alt={`${project.name} location`}
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary-dark via-black/50 to-transparent"></div>
      </div>
      <div ref={textRef} className="relative flex h-full flex-col items-center justify-center px-5 text-center sm:px-6">
        <div className="overflow-hidden">
          <h2 className="text-4xl font-light text-white tracking-tighter sm:text-6xl md:text-8xl lg:text-9xl">
            WELL CONNECTED
          </h2>
        </div>
        <div className="mt-[-0.35rem] overflow-hidden sm:mt-[-1rem] md:mt-[-2rem]">
          <h2 className="text-4xl font-medium text-white tracking-tighter sm:text-6xl md:text-8xl lg:text-9xl">
            YET CALM
          </h2>
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
          Schools, market, transport, and healthcare stay within quick reach, while the site planning keeps the internal experience quieter and greener.
        </p>
      </div>
    </section>
  );
};

export default ParallaxSection;
