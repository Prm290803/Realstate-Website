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
    <section className="min-h-screen bg-white px-5 py-20 text-primary-dark sm:px-6 md:px-12 md:py-24 lg:px-24 lg:py-32">
      <div className="grid grid-cols-12 gap-10 lg:gap-12">
        <div className="col-span-12 md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-accent-gold"></div>
              <span className="text-accent-gold text-sm tracking-wider">THE PERKS OF LIVING</span>
            </div>
            <h2 className="text-3xl font-light leading-tight text-primary-dark sm:text-5xl md:text-6xl">
              Built for project
              <br />
              presentation and conversion
            </h2>
            <div className="mt-12 space-y-8">
              {perks.map((perk, idx) => (
                <motion.div 
                  key={idx}
                  className="flex gap-4 items-start group cursor-pointer"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="w-1 h-12 bg-accent-gold group-hover:h-16 transition-all duration-300"></div>
                  <div>
                    <h3 className="text-xl font-medium tracking-wide">{perk.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{perk.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-7 relative">
          <motion.div 
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={project.masterplanImage}
              alt={`${project.name} project view`}
              className="h-[320px] w-full object-cover sm:h-[440px] md:h-[600px]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-white/20 via-transparent to-transparent"></div>
          </motion.div>
          <motion.div 
            className="mt-5 max-w-[280px] rounded-xl bg-white/90 p-5 shadow-xl backdrop-blur-xl md:absolute md:-bottom-6 md:-left-6 md:mt-0 md:max-w-[250px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-accent-gold text-xs tracking-wider">LOCATION SNAPSHOT</p>
            <div className="mt-2 space-y-2">
              {connectivity.slice(0, 3).map((item) => (
                <div key={item.title} className="flex justify-between gap-4 text-sm text-primary-dark">
                  <span>{item.title}</span>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PerksSection;
