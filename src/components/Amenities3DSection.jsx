// src/components/ArchitecturalShowcase.jsx
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ArchitecturalShowcase = () => {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // GSAP animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Staggered text reveal
      gsap.from(".reveal-text", {
        y: 200,
        opacity: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top center",
          end: "bottom center",
        }
      });
      
      // Image reveal animation
      gsap.from(".image-reveal", {
        scale: 1.4,
        opacity: 0,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".image-reveal",
          start: "top bottom",
          end: "bottom center",
          scrub: 1.2
        }
      });
      
      // Horizontal scroll section
      const horizontalSection = gsap.utils.toArray(".horizontal-item");
      gsap.to(horizontalSection, {
        xPercent: -100 * (horizontalSection.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".horizontal-scroll",
          pin: true,
          scrub: 1,
          snap: 1 / (horizontalSection.length - 1),
          end: () => "+=" + document.querySelector(".horizontal-scroll").offsetWidth
        }
      });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-[#0A0A0A]">
      
      {/* ========== CUSTOM CURSOR ========== */}
      <motion.div 
        className="fixed w-8 h-8 border border-[#D4AF37] rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x * 50,
          y: mousePosition.y * 50,
          scale: activeTab !== null ? 1.5 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      
      {/* ========== HERO SECTION - BRUTALIST TYPOGRAPHY ========== */}
      <div className="hero-section relative min-h-screen flex items-center overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(45deg, #D4AF37 0px, #D4AF37 1px, transparent 1px, transparent 40px)`
          }} />
        </div>
        
        {/* Massive Background Text */}
        <motion.div 
          style={{ 
            x: useTransform(scrollYProgress, [0, 1], [0, -200]),
            opacity: useTransform(scrollYProgress, [0, 0.5], [0.15, 0])
          }}
          className="absolute top-1/2 left-0 -translate-y-1/2 text-[25vw] font-black text-white/5 whitespace-nowrap select-none"
        >
          EXCEPTIONAL
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-12 w-full">
          
          {/* Architectural Grid Lines */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="h-full w-px bg-[#D4AF37]/10 absolute left-0" />
            <div className="h-full w-px bg-[#D4AF37]/10 absolute left-1/4" />
            <div className="h-full w-px bg-[#D4AF37]/10 absolute left-2/4" />
            <div className="h-full w-px bg-[#D4AF37]/10 absolute left-3/4" />
            <div className="h-full w-px bg-[#D4AF37]/10 absolute right-0" />
          </div>
          
          <div className="grid grid-cols-12 gap-8">
            
            {/* Left Column - Numbers */}
            <div className="col-span-2">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-4 text-[#D4AF37]/40"
              >
                <div className="text-sm tracking-widest">01</div>
                <div className="w-px h-20 bg-[#D4AF37]/20 ml-2" />
                <div className="text-sm tracking-widest rotate-90 origin-left translate-x-2 translate-y-24">
                  INTRODUCTION
                </div>
              </motion.div>
            </div>
            
            {/* Center Column - Main Text */}
            <div className="col-span-8">
              <div className="space-y-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "120px" }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-px bg-[#D4AF37] mb-8"
                />
                
                <h1 className="text-7xl md:text-8xl lg:text-9xl xl:text-[11rem] font-light text-white leading-[0.9] tracking-tight">
                  <span className="reveal-text block overflow-hidden">
                    <span className="block">LIVING</span>
                  </span>
                  <span className="reveal-text block overflow-hidden">
                    <span className="block text-[#D4AF37] font-thin italic">BEYOND</span>
                  </span>
                  <span className="reveal-text block overflow-hidden">
                    <span className="block">MEASURE</span>
                  </span>
                </h1>
                
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="flex items-center gap-8 mt-12"
                >
                  <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                    A private enclave where architecture transcends the ordinary 
                    and every detail whispers sophistication.
                  </p>
                  <div className="w-32 h-px bg-[#D4AF37]/30" />
                  <p className="text-[#D4AF37] text-sm tracking-[.3em]">
                    EST. 2025
                  </p>
                </motion.div>
              </div>
            </div>
            
            {/* Right Column - Stats */}
            <div className="col-span-2">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="text-right space-y-8"
              >
                {['15 ACRES', '42 HOMES', '360° VIEWS'].map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl font-light text-white">{stat.split(' ')[0]}</div>
                    <div className="text-xs text-[#D4AF37]/60 tracking-wider">{stat.split(' ')[1]}</div>
                  </div>
                ))}
              </motion.div>
            </div>
            
          </div>
        </div>
        
        {/* Scroll Indicator - Animated Brackets */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8"
        >
          <span className="text-4xl text-[#D4AF37]/40 font-thin">[</span>
          <span className="text-4xl text-[#D4AF37]/40 font-thin">]</span>
        </motion.div>
        
      </div>
      
      {/* ========== IMAGE GALLERY WITH DRAMATIC REVEAL ========== */}
      <div className="relative py-40 px-8">
        
        <div className="max-w-7xl mx-auto">
          
          {/* Gallery Header */}
          <div className="flex items-center justify-between mb-20">
            <div>
              <div className="text-[#D4AF37] text-sm tracking-[.4em] mb-4">THE COLLECTION</div>
              <h2 className="text-5xl font-light text-white">Curated Spaces</h2>
            </div>
            <div className="text-right">
              <div className="text-8xl text-[#D4AF37]/10 font-thin">03</div>
              <div className="text-gray-400 text-sm">SIGNATURE AMENITIES</div>
            </div>
          </div>
          
          {/* Main Featured Image */}
          <div className="relative mb-20 group">
            <div className="image-reveal overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Luxury interior"
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            {/* Overlay Text */}
            <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-black to-transparent">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[#D4AF37] text-sm tracking-wider mb-2">01 — THE VISTA</div>
                  <h3 className="text-4xl font-light text-white">Infinity Pool & Lounge</h3>
                </div>
                <motion.button
                  whileHover={{ gap: '20px' }}
                  className="flex items-center gap-3 text-white group"
                >
                  <span className="text-sm tracking-wider">EXPLORE</span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </motion.button>
              </div>
            </div>
          </div>
          
          {/* Secondary Images Grid */}
          <div className="grid grid-cols-2 gap-8">
            {[
              { title: 'THE SANCTUARY', desc: 'Private Spa & Wellness', img: 'https://images.pexels.com/photos/161737/pedicure-salons-beauty-treatment-nails-161737.jpeg?auto=compress&cs=tinysrgb&w=800' },
              { title: 'THE CROWN', desc: 'Rooftop Observatory', img: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="relative group cursor-pointer overflow-hidden"
              >
                <img 
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
                
                {/* Corner Brackets */}
                <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-white/0 group-hover:border-white/60 transition-all duration-500" />
                <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-white/0 group-hover:border-white/60 transition-all duration-500" />
                
                <div className="absolute bottom-8 left-8">
                  <div className="text-[#D4AF37] text-xs tracking-wider mb-1">0{i + 2}</div>
                  <h4 className="text-2xl font-light text-white">{item.title}</h4>
                  <p className="text-gray-300 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
        
      </div>
      
      {/* ========== HORIZONTAL SCROLL SECTION ========== */}
      <div className="horizontal-scroll relative overflow-hidden">
        <div className="flex">
          
          {[
            { 
              title: 'ARCHITECTURE', 
              subtitle: 'Defined by Light',
              desc: 'Floor-to-ceiling glass walls dissolve the boundary between interior and exterior.',
              stat: '12FT',
              statLabel: 'CEILINGS'
            },
            { 
              title: 'MATERIALITY', 
              subtitle: 'Natural Elements',
              desc: 'Brushed brass, Italian marble, and warm woods create tactile luxury.',
              stat: '7',
              statLabel: 'PREMIUM MATERIALS'
            },
            { 
              title: 'TECHNOLOGY', 
              subtitle: 'Seamless Integration',
              desc: 'Smart home automation that anticipates your every need.',
              stat: '100%',
              statLabel: 'CONNECTED'
            }
          ].map((item, i) => (
            <div key={i} className="horizontal-item flex-shrink-0 w-screen h-screen flex items-center">
              <div className="max-w-7xl mx-auto px-8 md:px-12 w-full">
                <div className="grid grid-cols-12 gap-8 items-center">
                  
                  <div className="col-span-4">
                    <div className="text-9xl text-[#D4AF37]/10 font-thin mb-8">0{i + 4}</div>
                    <h3 className="text-5xl font-light text-white mb-4">{item.title}</h3>
                    <div className="w-20 h-px bg-[#D4AF37] mb-6" />
                    <p className="text-[#D4AF37] text-lg mb-4">{item.subtitle}</p>
                    <p className="text-gray-400 leading-relaxed mb-8">{item.desc}</p>
                    
                    <div className="inline-block border border-[#D4AF37]/30 p-6">
                      <div className="text-4xl font-light text-[#D4AF37]">{item.stat}</div>
                      <div className="text-xs text-gray-400 tracking-wider">{item.statLabel}</div>
                    </div>
                  </div>
                  
                  <div className="col-span-8">
                    <div className="relative">
                      <img 
                        src={`https://images.pexels.com/photos/${['2587054', '280229', '1457842'][i]}/pexels-photo-${['2587054', '280229', '1457842'][i]}.jpeg?auto=compress&cs=tinysrgb&w=1200`}
                        alt={item.title}
                        className="w-full h-[500px] object-cover"
                      />
                      <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-[#D4AF37]/20" />
                      <div className="absolute -top-6 -right-6 w-32 h-32 border border-[#D4AF37]/20" />
                    </div>
                  </div>
                  
                </div>
              </div>
            </div>
          ))}
          
        </div>
      </div>
      
      {/* ========== GRAND FINALE ========== */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Massive Background Bracket */}
        <div className="absolute text-[50rem] font-thin text-[#D4AF37]/5 select-none">
          ]
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="mb-12"
          >
            <div className="w-24 h-24 mx-auto relative">
              <div className="absolute inset-0 border border-[#D4AF37] rotate-45" />
              <div className="absolute inset-2 border border-[#D4AF37]/40 rotate-45" />
              <div className="absolute inset-4 border border-[#D4AF37]/20 rotate-45" />
            </div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-light text-white mb-8"
          >
            This is <span className="text-[#D4AF37] font-thin italic">living</span><br />
            elevated
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto"
          >
            A rare opportunity to own a piece of architectural excellence.<br />
            Only 42 residences. One legacy.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row gap-6 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="group relative px-12 py-5 bg-[#D4AF37] overflow-hidden"
            >
              <span className="relative z-10 text-black font-medium tracking-wider">
                BEGIN YOUR JOURNEY
              </span>
              <motion.div 
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="px-12 py-5 border border-white/20 text-white hover:border-[#D4AF37] transition-colors tracking-wider"
            >
              VIEW RESIDENCES
            </motion.button>
          </motion.div>
          
        </div>
        
        {/* Footer Grid Lines */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
        <div className="absolute bottom-8 left-8 text-[#D4AF37]/40 text-xs tracking-widest">
          © HORIZON GROVE 2025
        </div>
        <div className="absolute bottom-8 right-8 text-[#D4AF37]/40 text-xs tracking-widest">
          SAN CASSIANO
        </div>
        
      </div>
      
    </section>
  );
};

export default ArchitecturalShowcase;