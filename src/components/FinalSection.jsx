// src/components/FinalSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { project } from '../data/projectContent';

const FinalSection = () => {
  return (
    <section id="contact" className="relative min-h-[90vh] bg-primary-dark overflow-hidden">
      <div className="absolute inset-0">
        <img src={project.finalImage} alt={project.name} className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-t from-primary-dark via-primary-dark/80 to-transparent"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-8 inline-flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-accent-gold"></div>
            ))}
          </div>
          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            Enquire for {project.name}
          </h2>
          <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            Use this final section as the conversion point for site visits, brochure downloads, and direct sales follow-up for your township project.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.a
              href={`tel:${project.phone.replace(/\s+/g, '')}`}
              className="px-10 py-4 bg-accent-gold text-primary-dark rounded-full font-medium tracking-wide hover:bg-accent-gold/90 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Call Sales Team
            </motion.a>
            <motion.a
              href={`mailto:${project.email}`}
              className="px-10 py-4 border border-white/30 text-white rounded-full font-light tracking-wide hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Request Brochure
            </motion.a>
          </div>
          <div className="mt-24 pt-12 border-t border-white/10 flex flex-wrap justify-between gap-8 text-sm text-gray-400">
            <p>© 2025 Horizon Grove — San Cassiano Hills</p>
            <div className="flex gap-6">
              <a href={`tel:${project.phone.replace(/\s+/g, '')}`} className="hover:text-accent-gold transition">{project.phone}</a>
              <a href={`mailto:${project.email}`} className="hover:text-accent-gold transition">{project.email}</a>
              <a href="/apartments" className="hover:text-accent-gold transition">Residences</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalSection;
