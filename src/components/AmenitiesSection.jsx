import React from 'react';
import { motion } from 'framer-motion';
import { amenities } from '../data/projectContent';

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-[#0d0f12] px-5 py-20 sm:px-6 md:px-12 md:py-24 lg:px-24 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-accent-gold">Amenities</p>
          <h2 className="text-3xl font-light text-white sm:text-4xl md:text-7xl">
            Lifestyle that supports
            <span className="block text-accent-gold">daily living, not just brochure promises.</span>
          </h2>
        </div>

        <div className="space-y-16 md:space-y-20">
          {amenities.map((item, index) => (
            <div key={item.id} className="grid items-center gap-10 lg:grid-cols-12">
              <motion.div
                className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7 }}
              >
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
                  <img src={item.image} alt={item.title} className="h-[280px] w-full object-cover sm:h-[360px] md:h-[460px]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-accent-gold/30 bg-black/60 px-4 py-4 backdrop-blur-md sm:bottom-6 sm:left-auto sm:right-6 sm:px-6 sm:py-5">
                    <p className="text-3xl font-light text-accent-gold sm:text-4xl">{item.stat}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.28em] text-white/60">{item.statLabel}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="h-px w-12 bg-accent-gold" />
                  <span className="text-xs uppercase tracking-[0.35em] text-accent-gold">
                    Amenity {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-3xl font-light text-white sm:text-4xl md:text-5xl">{item.title}</h3>
                <p className="mt-3 text-lg text-accent-gold/80">{item.subtitle}</p>
                <p className="mt-6 max-w-xl text-base leading-7 text-gray-400">{item.description}</p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {item.features.map((feature) => (
                    <div key={feature} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white/80">
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
