// src/components/FinalSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { project } from '../data/projectContent';

const FinalSection = () => {
  return (
    <section id="contact" className="relative min-h-[90vh] overflow-hidden bg-primary-dark">
      <div className="absolute inset-0">
        <img src={project.finalImage} alt={project.name} className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-t from-primary-dark via-primary-dark/80 to-transparent"></div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-24 text-center sm:px-6 md:px-8 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl"
        >
          <div className="mb-8 inline-flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-2 w-2 rounded-full bg-accent-gold"></div>
            ))}
          </div>
          <h2 className="mb-6 text-4xl font-light text-white sm:text-5xl md:text-7xl">
            Enquire for {project.name}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base text-gray-300 sm:text-lg md:mb-12">
            Use this final section as the conversion point for site visits, brochure downloads, and direct sales follow-up for your township project.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row sm:gap-6">
            <motion.a
              href={`tel:${project.phone.replace(/\s+/g, '')}`}
              className="rounded-full bg-accent-gold px-8 py-4 font-medium tracking-wide text-primary-dark transition-all duration-300 hover:bg-accent-gold/90 sm:px-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Call Sales Team
            </motion.a>
            <motion.a
              href={`mailto:${project.email}`}
              className="rounded-full border border-white/30 px-8 py-4 font-light tracking-wide text-white transition-all duration-300 hover:bg-white/10 sm:px-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Request Brochure
            </motion.a>
          </div>
          <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 text-sm text-gray-400 md:mt-24 md:flex-row md:flex-wrap md:justify-between md:gap-8 md:pt-12">
            <p>2025 Horizon Grove | San Cassiano Hills</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
              <a href={`tel:${project.phone.replace(/\s+/g, '')}`} className="transition hover:text-accent-gold">{project.phone}</a>
              <a href={`mailto:${project.email}`} className="transition hover:text-accent-gold">{project.email}</a>
              <a href="/apartments" className="transition hover:text-accent-gold">Residences</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalSection;
