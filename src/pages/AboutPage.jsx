import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, Leaf, MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { connectivity, project, projectStats, schemeHighlights } from '../data/projectContent';

const principles = [
  {
    title: 'Project-first storytelling',
    desc: 'The website is built around one scheme so every section pushes clarity, trust, and enquiry.',
    icon: <Building2 size={20} />,
  },
  {
    title: 'Family-oriented planning',
    desc: 'Open space, practical layouts, and everyday amenity placement shape the whole project identity.',
    icon: <Users size={20} />,
  },
  {
    title: 'Green and calm positioning',
    desc: 'Landscaping, internal movement, and tower spacing support a quieter residential experience.',
    icon: <Leaf size={20} />,
  },
  {
    title: 'Secure premium community',
    desc: 'Arrival control, lobby design, and managed common areas help the project feel polished and safe.',
    icon: <ShieldCheck size={20} />,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f5efe6] text-[#221712]">
      <section className="relative overflow-hidden px-5 py-8 sm:px-6 md:px-12 md:py-10 lg:px-24">
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(139,109,67,0.4) 0, transparent 28%), radial-gradient(circle at 80% 30%, rgba(139,109,67,0.22) 0, transparent 22%), linear-gradient(to right, rgba(34,23,18,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,23,18,0.08) 1px, transparent 1px)',
              backgroundSize: 'auto, auto, 48px 48px, 48px 48px',
            }}
          />
        </div>

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#8a6b43] transition hover:gap-4 sm:text-sm sm:tracking-[0.25em]">
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-4 text-sm uppercase tracking-[0.42em] text-[#8a6b43]">About the Project</p>
              <h1 className="max-w-4xl text-4xl font-light leading-[0.92] tracking-[-0.05em] sm:text-5xl md:text-7xl">
                A different page
                <span className="block text-[#8a6b43]">for the story behind {project.name}.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#5d4c40]">
                This About page is intentionally softer and more editorial than the landing page. It explains the thinking behind the township, the planning approach, and how the project fits into your town without repeating the homepage layout.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-[#d5c7b3] bg-white/70 p-6 shadow-[0_20px_60px_rgba(57,39,27,0.08)]">
                <p className="text-xs uppercase tracking-[0.28em] text-[#8a6b43]">Snapshot</p>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {projectStats.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-[#eadfce] bg-[#fbf8f2] p-4">
                      <p className="text-2xl font-light text-[#221712]">{item.value}</p>
                      <p className="mt-2 text-sm text-[#6d5a4d]">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6 md:px-12 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="overflow-hidden rounded-[2.2rem] lg:col-span-7"
          >
            <img
              src={project.overviewImage}
              alt={project.name}
              className="h-[300px] w-full object-cover sm:h-[420px] md:h-[560px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="rounded-[2.2rem] border border-[#d5c7b3] bg-[#221712] p-8 text-white lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-accent-gold">What makes it different</p>
            <p className="mt-6 text-lg leading-8 text-white/78">
              {project.overview}
            </p>
            <div className="mt-8 space-y-4">
              {connectivity.map((item) => (
                <div key={item.title} className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-accent-gold" />
                    <span className="text-sm text-white/80">{item.title}</span>
                  </div>
                  <span className="text-sm text-accent-gold">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 md:px-12 md:py-16 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#8a6b43]">Design Principles</p>
            <h2 className="text-3xl font-light sm:text-4xl md:text-6xl">How the project is intended to be understood.</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {principles.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-[2rem] border border-[#ddcfbd] bg-white/70 p-6"
              >
                <div className="mb-4 text-[#8a6b43]">{item.icon}</div>
                <h3 className="text-2xl font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5d4c40]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#221712] px-5 py-16 text-white sm:px-6 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-center gap-4">
            <Sparkles size={18} className="text-accent-gold" />
            <p className="text-sm uppercase tracking-[0.35em] text-accent-gold">Scheme Moments</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-4">
            {schemeHighlights.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.03]">
                <img src={item.image} alt={item.title} className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-2xl font-light">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-6 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2rem] border border-[#d5c7b3] bg-white/75 px-8 py-10 md:flex-row">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#8a6b43]">Next</p>
            <h3 className="mt-3 text-3xl font-light">Move from the story to the actual residences.</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5d4c40]">
              The About page introduces the project identity. The apartments page now handles unit selection and sales-focused details separately.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/apartments" className="rounded-full bg-[#221712] px-8 py-4 text-sm uppercase tracking-[0.2em] text-white transition hover:bg-black">
              View Residences
            </Link>
            <a href={`mailto:${project.email}`} className="rounded-full border border-[#221712]/20 px-8 py-4 text-sm uppercase tracking-[0.2em] text-[#221712] transition hover:border-[#8a6b43] hover:text-[#8a6b43]">
              Contact Team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
