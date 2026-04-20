// // src/components/StorySection.jsx - Architectural Amenities Masterpiece
// import React, { useRef, useEffect, useState } from 'react';
// import { motion, useScroll, useTransform, useInView } from 'framer-motion';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// const amenities = [
//   {
//     id: 1,
//     title: 'INFINITY EDGE',
//     subtitle: 'Suspended between earth and sky',
//     description: 'A 30-meter heated infinity pool that appears to float above the valley. Features an underwater sound system, submerged lounge beds, and a poolside bar carved into the mountainside.',
//     icon: '⟁',
//     image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     stats: { value: '30M', label: 'INFINITY LENGTH' },
//     color: '#D4AF37'
//   },
//   {
//     id: 2,
//     title: 'THE VAULT',
//     subtitle: 'A cathedral of cinema',
//     description: 'Twelve bespoke leather seats arranged in a subterranean theater with 4K laser projection, Dolby Atmos surround, and a curated library of over 1,000 films. Private screenings with sommelier service available.',
//     icon: '◈',
//     image: 'https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     stats: { value: '12', label: 'PRIVATE SEATS' },
//     color: '#C4A882'
//   },
//   {
//     id: 3,
//     title: 'SANCTUARY SPA',
//     subtitle: 'Where time dissolves',
//     description: 'Five treatment suites including a couples\' suite with private garden. Features Himalayan salt sauna, eucalyptus steam room, cold plunge pool, and a meditation cave carved from local stone.',
//     icon: '⎔',
//     image: 'https://images.pexels.com/photos/161737/pedicure-salons-beauty-treatment-nails-161737.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     stats: { value: '5', label: 'TREATMENT SANCTUARIES' },
//     color: '#B8963E'
//   },
//   {
//     id: 4,
//     title: 'CROWN LOUNGE',
//     subtitle: 'Above the clouds',
//     description: 'Rooftop retreat with retractable glass walls, three fire pits, and a brass-topped bar. Features 360° mountain views, telescope for stargazing, and heated floors for year-round comfort.',
//     icon: '⬡',
//     image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     stats: { value: '360°', label: 'PANORAMIC VISTA' },
//     color: '#D4AF37'
//   }
// ];

// const FloatingElement = ({ children, delay = 0 }) => {
//   return (
//     <motion.div
//       animate={{ 
//         y: [0, -15, 0],
//         rotate: [0, 2, 0, -2, 0]
//       }}
//       transition={{ 
//         duration: 8,
//         delay,
//         repeat: Infinity,
//         ease: "easeInOut"
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// };

// const AmenityShowcase = ({ amenity, index, isReversed }) => {
//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);
//   const isInView = useInView(containerRef, { amount: 0.3 });
  
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "end start"]
//   });
  
//   const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 0.9]);
//   const contentX = useTransform(scrollYProgress, [0, 0.3], [isReversed ? 100 : -100, 0]);
//   const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
//   const bracketX = useTransform(scrollYProgress, [0, 0.5, 1], [0, isReversed ? 30 : -30, 0]);

//   useEffect(() => {
//     if (imageRef.current) {
//       gsap.fromTo(imageRef.current,
//         { scale: 1.3, filter: 'brightness(0.6)' },
//         {
//           scale: 1,
//           filter: 'brightness(1)',
//           duration: 1.5,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: containerRef.current,
//             start: "top bottom",
//             end: "top center",
//             scrub: 1.5
//           }
//         }
//       );
//     }
//   }, []);

//   return (
//     <motion.div
//       ref={containerRef}
//       style={{ opacity }}
//       className={`relative min-h-screen flex items-center py-20 ${isReversed ? '' : ''}`}
//     >
//       {/* Massive background bracket */}
//       <motion.div 
//         style={{ x: bracketX }}
//         className={`absolute top-1/2 -translate-y-1/2 text-[40rem] font-thin text-accent-gold/5 select-none ${
//           isReversed ? 'right-0 translate-x-1/4' : 'left-0 -translate-x-1/4'
//         }`}
//       >
//         {isReversed ? ']' : '['}
//       </motion.div>
      
//       <div className={`max-w-7xl mx-auto px-6 lg:px-12 w-full ${
//         isReversed ? 'ml-auto' : 'mr-auto'
//       }`}>
//         <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center ${
//           isReversed ? 'lg:flex-row-reverse' : ''
//         }`}>
          
//           {/* Image Column */}
//           <motion.div 
//             className={`lg:col-span-7 relative ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
//           >
//             <div ref={imageRef} className="relative group">
//               {/* Architectural frame */}
//               <div className="absolute -inset-4 border border-accent-gold/20">
//                 <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-accent-gold"></div>
//                 <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-accent-gold"></div>
//                 <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-accent-gold"></div>
//                 <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-accent-gold"></div>
//               </div>
              
//               <div className="relative overflow-hidden">
//                 <motion.img 
//                   src={amenity.image} 
//                   alt={amenity.title}
//                   style={{ scale: imageScale }}
//                   className="w-full h-[600px] object-cover"
//                 />
                
//                 {/* Gradient overlays */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent"></div>
//                 <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/50 via-transparent to-transparent"></div>
                
//                 {/* Floating stat badge */}
//                 <FloatingElement delay={index * 0.5}>
//                   <div className="absolute bottom-8 right-8 bg-black/80 backdrop-blur-md px-8 py-4 border border-accent-gold/40">
//                     <div className="text-4xl font-light text-accent-gold">{amenity.stats.value}</div>
//                     <div className="text-xs tracking-widest text-gray-400 mt-1">{amenity.stats.label}</div>
//                   </div>
//                 </FloatingElement>
//               </div>
//             </div>
//           </motion.div>
          
//           {/* Content Column */}
//           <motion.div 
//             ref={contentRef}
//             style={{ x: contentX }}
//             className={`lg:col-span-5 space-y-8 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
//           >
//             {/* Number indicator */}
//             <motion.div 
//               initial={{ opacity: 0, x: -20 }}
//               animate={isInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ delay: 0.2 }}
//               className="text-8xl font-thin text-accent-gold/20"
//             >
//               0{index + 1}
//             </motion.div>
            
//             {/* Icon and title */}
//             <div className="space-y-4">
//               <motion.div 
//                 initial={{ scale: 0 }}
//                 animate={isInView ? { scale: 1 } : {}}
//                 transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
//                 className="text-6xl text-accent-gold"
//               >
//                 {amenity.icon}
//               </motion.div>
              
//               <h3 className="text-5xl lg:text-6xl font-light text-white tracking-tight">
//                 {amenity.title}
//               </h3>
              
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-px bg-accent-gold"></div>
//                 <p className="text-accent-gold/80 text-lg tracking-wide">{amenity.subtitle}</p>
//               </div>
//             </div>
            
//             {/* Description */}
//             <motion.p 
//               initial={{ opacity: 0 }}
//               animate={isInView ? { opacity: 1 } : {}}
//               transition={{ delay: 0.5 }}
//               className="text-gray-400 text-lg leading-relaxed"
//             >
//               {amenity.description}
//             </motion.p>
            
//             {/* Feature list */}
//             <motion.div 
//               initial={{ opacity: 0, y: 20 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: 0.6 }}
//               className="grid grid-cols-2 gap-4 pt-6 border-t border-accent-gold/20"
//             >
//               {['24/7 Access', 'Concierge', 'Private', 'Premium'].map((feature, i) => (
//                 <div key={i} className="flex items-center gap-2">
//                   <div className="w-1 h-1 bg-accent-gold rounded-full"></div>
//                   <span className="text-gray-300 text-sm tracking-wider">{feature}</span>
//                 </div>
//               ))}
//             </motion.div>
            
//             {/* CTA */}
//             <motion.button
//               initial={{ opacity: 0 }}
//               animate={isInView ? { opacity: 1 } : {}}
//               transition={{ delay: 0.7 }}
//               className="group relative px-0 py-3 text-accent-gold text-sm tracking-widest inline-flex items-center gap-4"
//             >
//               <span className="relative">
//                 DISCOVER MORE
//                 <motion.span 
//                   className="absolute bottom-0 left-0 w-full h-px bg-accent-gold origin-left"
//                   initial={{ scaleX: 0 }}
//                   whileHover={{ scaleX: 1 }}
//                   transition={{ duration: 0.3 }}
//                 />
//               </span>
//               <motion.span 
//                 className="text-2xl"
//                 animate={{ x: [0, 10, 0] }}
//                 transition={{ duration: 1.5, repeat: Infinity }}
//               >
//                 →
//               </motion.span>
//             </motion.button>
//           </motion.div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// const StorySection = () => {
//   const containerRef = useRef(null);
//   const titleRef = useRef(null);
  
//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);
    
//     const ctx = gsap.context(() => {
//       // Animate the main title
//       gsap.from(titleRef.current, {
//         y: 150,
//         opacity: 0,
//         duration: 1.5,
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: titleRef.current,
//           start: "top bottom",
//           end: "top center",
//           scrub: 1
//         }
//       });
//     }, containerRef);
    
//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={containerRef} className="relative bg-primary-dark overflow-hidden">
//       {/* Ambient background elements */}
//       <div className="fixed inset-0 pointer-events-none">
//         <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-accent-gold/5 to-transparent"></div>
//         <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent-gold/5 to-transparent"></div>
//       </div>
      
//       {/* Hero Title Section */}
//       <div className="relative min-h-screen flex items-center justify-center">
//         <div className="absolute inset-0 flex items-center justify-center">
//           <div className="text-[20vw] font-thin text-accent-gold/5 select-none">AMENITIES</div>
//         </div>
        
//         <div ref={titleRef} className="relative z-10 text-center px-6">
//           <motion.div 
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//             className="mb-8"
//           >
//             <span className="text-8xl text-accent-gold">⌂</span>
//           </motion.div>
          
//           <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-white tracking-tighter mb-6">
//             BEYOND<br />
//             <span className="text-accent-gold font-thin">EXPECTATION</span>
//           </h1>
          
//           <div className="flex items-center justify-center gap-6">
//             <div className="w-24 h-px bg-accent-gold/40"></div>
//             <p className="text-gray-400 text-xl tracking-widest uppercase">Curated Experiences</p>
//             <div className="w-24 h-px bg-accent-gold/40"></div>
//           </div>
          
//           {/* Scroll indicator */}
//           <motion.div 
//             animate={{ y: [0, 10, 0] }}
//             transition={{ duration: 2, repeat: Infinity }}
//             className="absolute bottom-12 left-1/2 -translate-x-1/2"
//           >
//             <div className="w-px h-16 bg-gradient-to-b from-accent-gold/60 to-transparent"></div>
//             <div className="mt-2 text-accent-gold/60 text-xs tracking-widest">SCROLL</div>
//           </motion.div>
//         </div>
//       </div>
      
//       {/* Amenity Showcases */}
//       {amenities.map((amenity, index) => (
//         <AmenityShowcase 
//           key={amenity.id}
//           amenity={amenity}
//           index={index}
//           isReversed={index % 2 === 1}
//         />
//       ))}
      
//       {/* Grand Finale Section */}
//       <div className="relative min-h-screen flex items-center justify-center">
//         <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent"></div>
        
//         <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1 }}
//             className="mb-12"
//           >
//             <span className="text-7xl text-accent-gold">❖</span>
//           </motion.div>
          
//           <motion.h2 
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-5xl md:text-7xl font-light text-white mb-8"
//           >
//             This is <span className="text-accent-gold">living</span><br />
//             reimagined
//           </motion.h2>
          
//           <motion.p 
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto"
//           >
//             Every amenity has been meticulously designed to create moments of wonder. 
//             This isn't just a residence—it's a masterpiece of experiential living.
//           </motion.p>
          
//           <motion.button
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="group relative px-12 py-5 bg-transparent border-2 border-accent-gold overflow-hidden"
//           >
//             <span className="relative z-10 text-accent-gold text-lg tracking-widest group-hover:text-primary-dark transition-colors duration-300">
//               BEGIN YOUR JOURNEY
//             </span>
//             <motion.div 
//               className="absolute inset-0 bg-accent-gold"
//               initial={{ y: '100%' }}
//               whileHover={{ y: 0 }}
//               transition={{ type: "spring", stiffness: 200, damping: 20 }}
//             />
//           </motion.button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default StorySection;


// src/components/StorySection.jsx - Enhanced Architectural Amenities
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const amenities = [
  {
    id: 1,
    title: 'INFINITY EDGE',
    subtitle: 'Suspended between earth and sky',
    description: 'A 30-meter heated infinity pool that appears to float above the valley. Features an underwater sound system, submerged lounge beds, and a poolside bar carved into the mountainside.',
    icon: '⟁',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stats: { value: '30M', label: 'INFINITY LENGTH' },
    features: ['Heated Year-Round', 'Underwater Audio', 'Submerged Beds', 'Poolside Bar'],
    color: '#D4AF37'
  },
  {
    id: 2,
    title: 'THE VAULT',
    subtitle: 'A cathedral of cinema',
    description: 'Twelve bespoke leather seats arranged in a subterranean theater with 4K laser projection, Dolby Atmos surround, and a curated library of over 1,000 films.',
    icon: '◈',
    image: 'https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stats: { value: '12', label: 'PRIVATE SEATS' },
    features: ['4K Laser', 'Dolby Atmos', '1,000+ Films', 'Sommelier Service'],
    color: '#C4A882'
  },
  {
    id: 3,
    title: 'SANCTUARY SPA',
    subtitle: 'Where time dissolves',
    description: 'Five treatment suites including a couples\' suite with private garden. Features Himalayan salt sauna, eucalyptus steam room, and cold plunge pool.',
    icon: '⎔',
    image: 'https://images.pexels.com/photos/161737/pedicure-salons-beauty-treatment-nails-161737.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stats: { value: '5', label: 'TREATMENT ROOMS' },
    features: ['Salt Sauna', 'Steam Room', 'Cold Plunge', 'Meditation Cave'],
    color: '#B8963E'
  },
  {
    id: 4,
    title: 'CROWN LOUNGE',
    subtitle: 'Above the clouds',
    description: 'Rooftop retreat with retractable glass walls, three fire pits, and a brass-topped bar. Features 360° mountain views and telescope for stargazing.',
    icon: '⬡',
    image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stats: { value: '360°', label: 'PANORAMIC VIEWS' },
    features: ['Glass Walls', 'Fire Pits', 'Brass Bar', 'Telescope'],
    color: '#D4AF37'
  }
];

/* ================= CUSTOM CURSOR ================= */
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e) => {
      if (e.target.closest('[data-cursor-hover]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
  
  return (
    <>
      <motion.div 
        className="fixed w-6 h-6 border border-accent-gold rounded-full pointer-events-none z-[100] hidden md:block"
        animate={{
          x: position.x - 12,
          y: position.y - 12,
          scale: isHovering ? 1.5 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div 
        className="fixed w-1.5 h-1.5 bg-accent-gold rounded-full pointer-events-none z-[100] hidden md:block"
        animate={{
          x: position.x - 3,
          y: position.y - 3
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 28 }}
      />
    </>
  );
};

/* ================= FLOATING ELEMENT ================= */
const FloatingElement = ({ children, delay = 0 }) => {
  return (
    <motion.div
      animate={{ 
        y: [0, -20, 0],
        rotate: [0, 3, 0, -3, 0]
      }}
      transition={{ 
        duration: 10,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  );
};

/* ================= IMAGE COMPARISON SLIDER ================= */
const ImageComparisonSlider = ({ images }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };
  
  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-[600px] overflow-hidden cursor-ew-resize"
      data-cursor-hover
    >
      <img src={images[1]} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={images[0]} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-2xl"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-xl">
          <div className="w-4 h-4 border-2 border-accent-gold rounded-full" />
        </div>
      </div>
    </div>
  );
};

/* ================= AMENITY SHOWCASE ================= */
const AmenityShowcase = ({ amenity, index, isReversed }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(containerRef, { amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.3, 1, 0.9]);
  const contentX = useTransform(scrollYProgress, [0, 0.3], [isReversed ? 80 : -80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.8, 1], [0, 1, 1, 0]);
  const bracketScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.9]);

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(imageRef.current,
        { scale: 1.4, filter: 'brightness(0.4)' },
        {
          scale: 1,
          filter: 'brightness(1)',
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "top center",
            scrub: 1.5
          }
        }
      );
    }
  }, []);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity }}
      className="relative min-h-screen flex items-center py-24"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Massive Background Bracket */}
      <motion.div 
        style={{ 
          x: useTransform(scrollYProgress, [0, 0.5, 1], [0, isReversed ? 50 : -50, 0]),
          scale: bracketScale
        }}
        className={`absolute top-1/2 -translate-y-1/2 text-[45rem] font-thin text-accent-gold/3 select-none ${
          isReversed ? 'right-0 translate-x-1/4' : 'left-0 -translate-x-1/4'
        }`}
      >
        {isReversed ? ']' : '['}
      </motion.div>
      
      {/* Background Number Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[30rem] font-black text-white/1 select-none">
          0{index + 1}
        </span>
      </div>
      
      <div className={`max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10`}>
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24 items-center`}>
          
          {/* Image Column */}
          <motion.div 
            className={`lg:col-span-7 relative ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
            data-cursor-hover
          >
            <div className="relative group">
              
              {/* Architectural Frame - Outer */}
              <motion.div 
                className="absolute -inset-5 border border-accent-gold/10"
                animate={{ 
                  borderColor: isHovered ? 'rgba(212, 175, 55, 0.3)' : 'rgba(212, 175, 55, 0.1)'
                }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Corner Accents */}
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-accent-gold/40" />
              <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-accent-gold/40" />
              <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-accent-gold/40" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-accent-gold/40" />
              
              <div ref={imageRef} className="relative overflow-hidden">
                <motion.img 
                  src={amenity.image} 
                  alt={amenity.title}
                  style={{ scale: imageScale }}
                  className="w-full h-[600px] object-cover transition-all duration-700"
                />
                
                {/* Dramatic Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className={`absolute inset-0 bg-gradient-to-r transition-opacity duration-500 ${
                  isReversed ? 'from-black/60 to-transparent' : 'from-transparent to-black/60'
                } ${isHovered ? 'opacity-0' : 'opacity-100'}`} />
                
                {/* Stat Badge - Floating */}
                <FloatingElement delay={index * 0.5}>
                  <motion.div 
                    className="absolute bottom-8 right-8 bg-black/90 backdrop-blur-xl px-10 py-6 border border-accent-gold/30"
                    whileHover={{ scale: 1.05 }}
                    data-cursor-hover
                  >
                    <div className="text-5xl font-light text-accent-gold tracking-tight">{amenity.stats.value}</div>
                    <div className="text-xs tracking-[.3em] text-gray-400 mt-2">{amenity.stats.label}</div>
                  </motion.div>
                </FloatingElement>
                
                {/* Hover Overlay */}
                <motion.div 
                  className="absolute inset-0 bg-accent-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </div>
          </motion.div>
          
          {/* Content Column */}
          <motion.div 
            ref={contentRef}
            style={{ x: contentX }}
            className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <div className="space-y-8">
              
              {/* Section Label */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-px bg-accent-gold" />
                <span className="text-accent-gold text-xs tracking-[.4em]">SIGNATURE AMENITY</span>
              </motion.div>
              
              {/* Number & Icon */}
              <div className="flex items-start gap-6">
                <motion.div 
                  initial={{ scale: 0, rotate: -45 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="text-7xl text-accent-gold/30 font-thin"
                >
                  0{index + 1}
                </motion.div>
                
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ type: "spring", stiffness: 200, delay: 0.25 }}
                  className="text-7xl text-accent-gold"
                >
                  {amenity.icon}
                </motion.div>
              </div>
              
              {/* Title */}
              <div className="space-y-3">
                <motion.h3 
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="text-6xl lg:text-7xl font-light text-white tracking-tight leading-[1.1]"
                >
                  {amenity.title}
                </motion.h3>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.35 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-px bg-accent-gold/60" />
                  <p className="text-accent-gold/80 text-xl tracking-wide">{amenity.subtitle}</p>
                </motion.div>
              </div>
              
              {/* Description */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 }}
                className="text-gray-400 text-lg leading-relaxed"
              >
                {amenity.description}
              </motion.p>
              
              {/* Features Grid */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-4 pt-6 border-t border-accent-gold/10"
              >
                {amenity.features.map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-3 group/item"
                    data-cursor-hover
                  >
                    <div className="w-1.5 h-1.5 bg-accent-gold rounded-full group-hover/item:scale-150 transition-transform" />
                    <span className="text-gray-300 text-sm tracking-wider">{feature}</span>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* CTA */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
                className="group relative px-0 py-4 text-accent-gold text-sm tracking-[.3em] inline-flex items-center gap-6"
                data-cursor-hover
              >
                <span className="relative">
                  DISCOVER MORE
                  <motion.span 
                    className="absolute -bottom-1 left-0 w-full h-px bg-accent-gold origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </span>
                <motion.span 
                  className="text-2xl"
                  animate={{ x: [0, 12, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.button>
              
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

/* ================= MAIN COMPONENT ================= */
const StorySection = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Hero title animation
      gsap.from(titleRef.current, {
        y: 200,
        opacity: 0,
        duration: 1.8,
        ease: "power4.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top bottom-=100",
          end: "top center",
          scrub: 1
        }
      });
      
      // Staggered text reveal for hero
      gsap.from(".hero-text-reveal", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top center",
          end: "bottom center",
        }
      });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-[#0A0A0A] overflow-hidden">
      
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Animated Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #D4AF37 1px, transparent 1px),
                            linear-gradient(to bottom, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>
      
      {/* Ambient Light Orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            x: mousePosition.x,
            y: mousePosition.y
          }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            x: -mousePosition.x,
            y: -mousePosition.y
          }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]"
        />
      </div>
      
      {/* ========== HERO SECTION ========== */}
      <div className="hero-section relative min-h-screen flex items-center justify-center">
        
        {/* Massive Background Text */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-[25vw] font-black text-white whitespace-nowrap select-none"
          >
            PRIVILEGE
          </motion.div>
        </div>
        
        {/* Vertical Lines */}
        <div className="absolute inset-0 flex justify-around pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-px h-full bg-accent-gold/5" />
          ))}
        </div>
        
        <div ref={titleRef} className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          
          {/* Top Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-32 h-px bg-accent-gold mx-auto mb-12"
          />
          
          {/* Main Heading */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl xl:text-[11rem] font-light text-white tracking-tight leading-[0.9] mb-8">
            <span className="hero-text-reveal block overflow-hidden">
              <span className="block">CURATED</span>
            </span>
            <span className="hero-text-reveal block overflow-hidden">
              <span className="block text-accent-gold font-thin italic">EXCELLENCE</span>
            </span>
          </h1>
          
          {/* Subtitle */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-6"
          >
            <div className="w-20 h-px bg-accent-gold/30" />
            <p className="text-gray-400 text-lg md:text-xl tracking-[.3em] uppercase">
              World-Class Amenities
            </p>
            <div className="w-20 h-px bg-accent-gold/30" />
          </motion.div>
          
          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-12 md:gap-20 mt-16"
          >
            {[
              { value: '04', label: 'Signature Amenities' },
              { value: '24/7', label: 'Concierge' },
              { value: '100%', label: 'Satisfaction' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-light text-accent-gold">{stat.value}</div>
                <div className="text-xs text-gray-500 tracking-wider mt-2">{stat.label}</div>
              </div>
            ))}
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute -bottom-32 left-1/2 -translate-x-1/2"
          >
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-4"
            >
              <span className="text-accent-gold/30 text-sm tracking-[.4em]">SCROLL</span>
              <div className="w-px h-20 bg-gradient-to-b from-accent-gold/50 to-transparent" />
              <div className="flex gap-4">
                <span className="text-3xl text-accent-gold/20 font-thin">[</span>
                <span className="text-3xl text-accent-gold/20 font-thin">]</span>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
      
      {/* ========== AMENITY SHOWCASES ========== */}
      {amenities.map((amenity, index) => (
        <AmenityShowcase 
          key={amenity.id}
          amenity={amenity}
          index={index}
          isReversed={index % 2 === 1}
        />
      ))}
      
      {/* ========== GRAND FINALE ========== */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Massive Bracket */}
        <div className="absolute inset-0 flex items-center justify-center text-[50rem] font-thin text-accent-gold/3 select-none">
          ]
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="mb-16"
          >
            <div className="relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 border-2 border-accent-gold/30 rotate-45" />
              <div className="absolute inset-4 border border-accent-gold/50 rotate-45" />
              <div className="absolute inset-8 bg-accent-gold/5 rotate-45" />
            </div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-light text-white mb-8 leading-[1.2]"
          >
            The Art of<br />
            <span className="text-accent-gold font-thin italic">Elevated Living</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-xl md:text-2xl mb-16 max-w-3xl mx-auto leading-relaxed"
          >
            Every detail meticulously crafted. Every experience unforgettable.
            This is more than a residence—it's your legacy.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row gap-6 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="group relative px-14 py-6 bg-accent-gold overflow-hidden"
              data-cursor-hover
            >
              <span className="relative z-10 text-black font-medium tracking-[.2em] text-sm">
                SCHEDULE PRIVATE TOUR
              </span>
              <motion.div 
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="px-14 py-6 border border-accent-gold/30 text-accent-gold hover:border-accent-gold tracking-[.2em] text-sm transition-colors"
              data-cursor-hover
            >
              DOWNLOAD BROCHURE
            </motion.button>
          </motion.div>
          
        </div>
        
        {/* Footer */}
        <div className="absolute bottom-8 left-8 right-8 flex justify-between text-accent-gold/20 text-xs tracking-[.3em]">
          <span>HORIZON GROVE</span>
          <span>SAN CASSIANO • 2025</span>
        </div>
        
      </div>
      
    </section>
  );
};

export default StorySection;