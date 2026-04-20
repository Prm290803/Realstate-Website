import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bath, BedDouble, Building2, CarFront, Check, Maximize2, Trees, Waves } from 'lucide-react';
import { apartmentTypes, project } from '../data/projectContent';

const unitMood = {
  '2BHK': {
    tone: 'Smart Start',
    accent: 'Young families and first-time buyers',
    cover: 'https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  '3BHK': {
    tone: 'Family Favorite',
    accent: 'The most balanced layout in the project',
    cover: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  '4BHK': {
    tone: 'Premium Corner',
    accent: 'For buyers who want larger entertaining zones',
    cover: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
};

const lifestyleNotes = [
  {
    title: 'Better natural light',
    desc: 'Unit planning focuses on larger openings and open tower spacing.',
    icon: <Waves size={18} />,
  },
  {
    title: 'Project-facing greens',
    desc: 'Balconies and key living zones are designed around internal greens and calmer views.',
    icon: <Trees size={18} />,
  },
  {
    title: 'Efficient core planning',
    desc: 'A practical lift-lobby-to-home transition keeps the layout premium but easy to live in.',
    icon: <Building2 size={18} />,
  },
];

export default function ApartmentsRedesignPage() {
  const [selectedUnit, setSelectedUnit] = useState('3BHK');
  const [selectedImage, setSelectedImage] = useState(0);

  const currentUnit = useMemo(
    () => apartmentTypes.find((unit) => unit.id === selectedUnit) || apartmentTypes[1],
    [selectedUnit]
  );

  const currentMood = unitMood[selectedUnit] || unitMood['3BHK'];

  return (
    <main className="min-h-screen bg-[#0c0f12] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={currentMood.cover} alt={currentUnit.title} className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,10,0.35),rgba(5,7,10,0.88)_55%,#0c0f12_100%)]" />
        </div>

        <div className="relative z-10 px-5 py-8 sm:px-6 md:px-12 md:py-10 lg:px-24">
          <Link to="/" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-accent-gold transition hover:gap-4 sm:text-sm sm:tracking-[0.25em]">
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mt-12 grid items-end gap-8 md:mt-16 md:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-accent-gold sm:text-sm sm:tracking-[0.45em]">{project.name} Residences</p>
              <h1 className="max-w-4xl text-4xl font-light leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-7xl lg:text-[6rem]">
                Apartments designed to feel calmer,
                <span className="block text-accent-gold">clearer, and more premium.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                This page is rebuilt as a premium selector instead of a technical dashboard. Buyers can compare unit types, review mood and pricing, and understand the layouts without fighting a noisy floor-plan interface.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.35em] text-white/45">Current Selection</p>
                <h2 className="mt-3 text-3xl font-light">{currentUnit.id}</h2>
                <p className="mt-2 text-accent-gold">{currentMood.tone}</p>
                <p className="mt-4 text-sm leading-6 text-white/65">{currentMood.accent}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-0 z-20 border-y border-white/8 bg-[#0c0f12]/85 px-5 py-4 backdrop-blur-xl sm:px-6 md:px-12 lg:px-24">
        <div className="flex flex-wrap gap-3">
          {apartmentTypes.map((unit) => (
            <motion.button
              key={unit.id}
              onClick={() => {
                setSelectedUnit(unit.id);
                setSelectedImage(0);
              }}
              className={`rounded-full px-5 py-3 text-sm uppercase tracking-[0.2em] transition ${
                selectedUnit === unit.id
                  ? 'bg-accent-gold text-black'
                  : 'border border-white/10 bg-white/[0.03] text-white/70 hover:border-accent-gold/40 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {unit.id}
            </motion.button>
          ))}
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 md:px-12 md:py-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <motion.div
            key={`${selectedUnit}-gallery`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <img src={currentUnit.images[selectedImage]} alt={currentUnit.title} className="h-[300px] w-full object-cover sm:h-[420px] md:h-[520px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:gap-6 sm:p-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-accent-gold">{currentUnit.subtitle}</p>
                  <h2 className="mt-2 text-2xl font-light sm:mt-3 sm:text-3xl md:text-5xl">{currentUnit.title}</h2>
                </div>
                <div className="rounded-2xl border border-white/15 bg-black/35 px-4 py-3 backdrop-blur-md sm:px-5 sm:py-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/45">Starting Price</p>
                  <p className="mt-2 text-2xl font-light text-accent-gold">{currentUnit.price}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {currentUnit.images.map((img, index) => (
                <button
                  key={`${currentUnit.id}-${index}`}
                  onClick={() => setSelectedImage(index)}
                  className={`overflow-hidden rounded-[1.4rem] border transition ${
                    selectedImage === index ? 'border-accent-gold' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${currentUnit.title} view ${index + 1}`} className="h-20 w-full object-cover sm:h-28" />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.aside
            key={`${selectedUnit}-details`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2rem] border border-white/10 bg-[#11161b] p-7">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-accent-gold" />
                <span className="text-xs uppercase tracking-[0.32em] text-accent-gold">Residence Snapshot</span>
              </div>

              <p className="mt-6 text-base leading-7 text-white/70">{currentUnit.description}</p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { icon: <Maximize2 size={18} />, value: currentUnit.size, label: 'Area Range' },
                  { icon: <BedDouble size={18} />, value: `${currentUnit.bedrooms}`, label: 'Bedrooms' },
                  { icon: <Bath size={18} />, value: `${currentUnit.bathrooms}`, label: 'Bathrooms' },
                  { icon: <CarFront size={18} />, value: `${currentUnit.parking}`, label: 'Parking' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 text-accent-gold">{item.icon}</div>
                    <p className="text-lg font-medium text-white">{item.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <p className="mb-4 text-xs uppercase tracking-[0.32em] text-white/45">Key Features</p>
                <div className="grid gap-3">
                  {currentUnit.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-sm text-white/80">
                      <Check size={16} className="text-accent-gold" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      <section className="px-5 py-4 sm:px-6 md:px-12 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,#131920,#0f1318)] p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-accent-gold" />
              <span className="text-xs uppercase tracking-[0.32em] text-accent-gold">Layout Reading</span>
            </div>
            <h3 className="mt-5 text-3xl font-light">A simpler way to explain the floor layout</h3>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
              The old apartment page felt too technical and visually heavy. This new section keeps the useful part, room dimensions, while presenting the information in a calmer premium layout.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {Object.entries(currentUnit.dimensions).map(([room, size]) => (
                <div key={room} className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/45">{room.replace(/([A-Z])/g, ' $1').trim()}</p>
                  <p className="mt-3 text-2xl font-light text-accent-gold">{size}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#11161b] p-8 lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.32em] text-accent-gold">Why it feels better</p>
            <div className="mt-6 space-y-5">
              {lifestyleNotes.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="mb-3 text-accent-gold">{item.icon}</div>
                  <h4 className="text-xl font-medium">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-white/65">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 md:px-12 md:py-16 lg:px-24">
        <div className="mx-auto max-w-7xl rounded-[2.4rem] border border-white/10 bg-[#f2ece3] p-8 text-[#1d140f] md:p-10">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.35em] text-[#8d6b43]">Compare Units</p>
              <h3 className="mt-4 text-4xl font-light">Choose the residence that fits your family rhythm.</h3>
              <p className="mt-4 text-sm leading-7 text-[#5b4a3e]">
                This comparison section is cleaner than the previous table and feels more like a premium selector than raw data.
              </p>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {apartmentTypes.map((unit) => (
                <button
                  key={unit.id}
                  onClick={() => {
                    setSelectedUnit(unit.id);
                    setSelectedImage(0);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`grid items-center gap-4 rounded-[1.8rem] border p-5 text-left transition md:grid-cols-[1fr_auto_auto_auto] ${
                    selectedUnit === unit.id ? 'border-[#8d6b43] bg-white' : 'border-[#ddcfbd] bg-white/60 hover:bg-white'
                  }`}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#8d6b43]">{unit.id}</p>
                    <p className="mt-2 text-2xl font-light">{unit.title}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#8d6b43]">Area</p>
                    <p className="mt-2 text-sm">{unit.size}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#8d6b43]">Beds</p>
                    <p className="mt-2 text-sm">{unit.bedrooms}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#8d6b43]">From</p>
                    <p className="mt-2 text-sm font-medium">{unit.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 pt-8 sm:px-6 md:px-12 md:pb-24 lg:px-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2rem] border border-accent-gold/20 bg-[linear-gradient(135deg,rgba(198,168,125,0.12),rgba(198,168,125,0.03))] px-8 py-10 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-accent-gold">Next Step</p>
            <h3 className="mt-3 text-3xl font-light">Request pricing, plans, and availability.</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">
              This page is now focused on helping a buyer understand the unit mix faster. If you want, I can also build a dedicated brochure download form next.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={`tel:${project.phone.replace(/\s+/g, '')}`}
              className="rounded-full bg-accent-gold px-8 py-4 text-sm uppercase tracking-[0.2em] text-black transition hover:opacity-90"
            >
              Call Sales
            </a>
            <a
              href={`mailto:${project.email}`}
              className="rounded-full border border-white/20 px-8 py-4 text-sm uppercase tracking-[0.2em] text-white transition hover:border-accent-gold hover:text-accent-gold"
            >
              Email Enquiry
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
