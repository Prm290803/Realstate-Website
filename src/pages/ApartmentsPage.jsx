
import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Maximize2, Bed, Bath, Square, Car,
  Sparkles
} from 'lucide-react';
import FloorPlanMap from '../components/FloorPlanMap';
import { loadAdminFloorPlans } from '../utils/floorPlanStorage';
 
const ApartmentsPage = () => {
  const [selectedUnit, setSelectedUnit] = useState(() => {
    const saved = loadAdminFloorPlans();
    if (!saved) return '3BHK';
    const units = Object.keys(saved);
    if (units.length === 0) return '3BHK';
    return units.includes('3BHK') ? '3BHK' : units[0];
  });
  const [selectedImage, setSelectedImage] = useState(0);
  const [aiPlans] = useState(() => loadAdminFloorPlans());
  const sectionRef = useRef(null);
 
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const scale   = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
 
  const activeFloorMapPlans = aiPlans || undefined;

  const handleSelectUnit = (unitId) => {
    setSelectedUnit(unitId);
    setSelectedImage(0);
  };
 
  const apartmentTypes = [
    {
      id: '2BHK',
      title: '2 BHK LUXURY APARTMENT',
      subtitle: 'Elegant Living Spaces',
      size: '1,250 - 1,450 sq ft',
      price: 'Starting from ₹2.5 Cr',
      bedrooms: 2, bathrooms: 2, balcony: 1, parking: 1,
      description: 'Perfect for small families seeking luxury and comfort. Features spacious bedrooms with ensuite bathrooms and a private balcony overlooking the gardens.',
      features: ['Smart Home Automation','Italian Marble Flooring','Modular Kitchen','Central AC','24/7 Security','Video Door Phone'],
      floorPlan: '/api/placeholder/800/600',
      images: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg',
        'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg',
      ],
      dimensions: { living:"22' x 18'", masterBed:"16' x 14'", bedroom2:"14' x 12'", kitchen:"12' x 10'", dining:"14' x 12'" },
    },
    {
      id: '3BHK',
      title: '3 BHK GRAND RESIDENCE',
      subtitle: 'The Perfect Family Haven',
      size: '1,800 - 2,100 sq ft',
      price: 'Starting from ₹3.8 Cr',
      bedrooms: 3, bathrooms: 3, balcony: 2, parking: 2,
      description: 'Spacious and thoughtfully designed for growing families. Each bedroom features walk-in closets and premium finishes throughout.',
      features: ['Private Balcony in Master Bedroom','Walk-in Closets','Premium German Kitchen','Dedicated Pooja Room','Study Area','Smart Lighting System'],
      floorPlan: '/api/placeholder/800/600',
      images: [
        'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg',
        'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
        'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg',
      ],
      dimensions: { living:"24' x 20'", masterBed:"18' x 16'", bedroom2:"15' x 13'", bedroom3:"15' x 13'", kitchen:"14' x 12'", dining:"16' x 14'" },
    },
    {
      id: '4BHK',
      title: '4 BHK PRESIDENTIAL SUITE',
      subtitle: 'Ultimate Luxury Redefined',
      size: '2,500 - 3,000 sq ft',
      price: 'Starting from ₹6.2 Cr',
      bedrooms: 4, bathrooms: 4, balcony: 3, parking: 2,
      description: 'Experience unparalleled luxury with expansive living areas, a private terrace, and panoramic views of the city skyline.',
      features: ['Private Terrace Garden','Home Theater Room','Wine Cellar','Jacuzzi in Master Bath','Private Elevator Access','Concierge Service'],
      floorPlan: '/api/placeholder/800/600',
      images: [
        'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg',
        'https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg',
        'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg',
      ],
      dimensions: { living:"28' x 24'", masterBed:"20' x 18'", bedroom2:"16' x 14'", bedroom3:"16' x 14'", bedroom4:"15' x 13'", kitchen:"16' x 12'", dining:"18' x 16'" },
    },
    {
      id: 'PENTHOUSE',
      title: 'SKY PENTHOUSE',
      subtitle: 'The Pinnacle of Luxury',
      size: '4,500 - 5,500 sq ft',
      price: 'Upon Request',
      bedrooms: 5, bathrooms: 6, balcony: 4, parking: 3,
      description: 'Crowning jewel of Horizon Grove. Features double-height ceilings, a private rooftop pool, and 360-degree panoramic views.',
      features: ['Private Rooftop Infinity Pool','Sky Garden','Private Gym & Spa','Home Cinema','Wine Cellar & Tasting Room','Personal Butler Service','Chauffeur-Driven Car','Private Helipad Access'],
      floorPlan: '/api/placeholder/800/600',
      images: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg',
        'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg',
      ],
      dimensions: { living:"35' x 30'", masterBed:"24' x 20'", bedroom2:"18' x 16'", bedroom3:"18' x 16'", bedroom4:"16' x 14'", bedroom5:"16' x 14'", kitchen:"20' x 16'", dining:"22' x 18'" },
    },
  ];
 
  const currentUnit = apartmentTypes.find(unit => unit.id === selectedUnit);
 
  return (
    <div ref={sectionRef} className="bg-primary-dark min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <motion.div className="relative h-[50vh] overflow-hidden" style={{ opacity }}>
        <div className="absolute inset-0">
          <img src={currentUnit?.images[0]} alt={currentUnit?.title} className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-primary-dark/50 to-primary-dark"/>
        </div>
        <div className="relative z-10 h-full flex items-center px-8 md:px-16 lg:px-24">
          <div className="max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-accent-gold mb-8 hover:gap-3 transition-all">
              <ArrowLeft size={20}/><span>Back to Home</span>
            </Link>
            <motion.h1 className="text-6xl md:text-8xl font-light text-white tracking-tighter"
              initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8 }}>
              EXCLUSIVE
            </motion.h1>
            <motion.h1 className="text-6xl md:text-8xl font-light text-white tracking-tighter mt-2"
              initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8, delay:0.1 }}>
              RESIDENCES
            </motion.h1>
          </div>
        </div>
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y:[0,10,0] }} transition={{ repeat:Infinity, duration:2 }}>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-bounce"/>
          </div>
        </motion.div>
      </motion.div>
 
      {/* ── Unit Tabs ─────────────────────────────────────────── */}
      <div className="sticky top-0 z-20 bg-primary-dark/95 backdrop-blur-md border-b border-white/10">
        <div className="px-8 md:px-16 lg:px-24 py-4">
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            {apartmentTypes.map(unit => (
              <motion.button key={unit.id} onClick={() => handleSelectUnit(unit.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  selectedUnit === unit.id ? 'bg-accent-gold text-primary-dark' : 'bg-white/5 text-white hover:bg-white/10'
                }`}
                whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                <span className="font-medium">{unit.id === 'PENTHOUSE' ? 'PENTHOUSE' : `${unit.id} APT`}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
 
      {/* ── Main Content ──────────────────────────────────────── */}
      <div className="px-8 md:px-16 lg:px-24 py-16">
        <motion.div className="max-w-7xl mx-auto" style={{ scale }}>
          {/* Title */}
          <div className="mb-12">
            <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-px bg-accent-gold"/>
                <span className="text-accent-gold text-sm tracking-wider">{currentUnit?.subtitle}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light text-white">{currentUnit?.title}</h2>
              <div className="flex flex-wrap gap-6 mt-4">
                <div className="flex items-center gap-2 text-gray-400"><Maximize2 size={18}/><span>{currentUnit?.size}</span></div>
                <div className="flex items-center gap-2 text-accent-gold"><span className="text-xl font-light">{currentUnit?.price}</span></div>
              </div>
            </motion.div>
          </div>
 
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            {/* ── Left Column ── */}
            <div className="col-span-12 lg:col-span-7">
              <motion.div initial={{ opacity:0, x:-50 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.8 }}>
                {/* Gallery */}
                <div className="relative rounded-2xl overflow-hidden mb-4">
                  <img src={currentUnit?.images[selectedImage]} alt={currentUnit?.title} className="w-full h-[400px] md:h-[500px] object-cover"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {currentUnit?.images.map((img, idx) => (
                    <motion.div key={idx}
                      className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden cursor-pointer transition-all ${selectedImage===idx ? 'ring-2 ring-accent-gold' : 'opacity-60'}`}
                      whileHover={{ scale:1.05 }} onClick={() => setSelectedImage(idx)}>
                      <img src={img} alt={`View ${idx+1}`} className="w-full h-full object-cover"/>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
 
              {/* ── FLOOR PLAN ── */}
              <motion.div className="mt-12"
                initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8, delay:0.2 }}>
                <h3 className="text-2xl font-light text-white mb-6">Floor Plan</h3>
                <FloorPlanMap unitId={selectedUnit} plansOverride={activeFloorMapPlans} />
              </motion.div>
            </div>
 
            {/* ── Right Column ── */}
            <div className="col-span-12 lg:col-span-5">
              <motion.div initial={{ opacity:0, x:50 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.8 }}>
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon:<Bed size={24}/>, value:currentUnit?.bedrooms, label:'Bedrooms' },
                    { icon:<Bath size={24}/>, value:currentUnit?.bathrooms, label:'Bathrooms' },
                    { icon:<Square size={24}/>, value:currentUnit?.balcony, label:'Balconies' },
                    { icon:<Car size={24}/>, value:currentUnit?.parking, label:'Parking' },
                  ].map(({ icon, value, label }) => (
                    <div key={label} className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="text-accent-gold mb-2">{icon}</div>
                      <p className="text-2xl text-white">{value}</p>
                      <p className="text-xs text-gray-400">{label}</p>
                    </div>
                  ))}
                </div>
 
                {/* Description */}
                <div className="mb-8">
                  <h3 className="text-xl font-light text-white mb-3">About this Residence</h3>
                  <p className="text-gray-400 leading-relaxed">{currentUnit?.description}</p>
                </div>
 
                {/* Room Dimensions */}
                <div className="mb-8">
                  <h3 className="text-xl font-light text-white mb-3">Room Dimensions</h3>
                  <div className="space-y-2">
                    {Object.entries(currentUnit?.dimensions || {}).map(([room, size]) => (
                      <div key={room} className="flex justify-between py-2 border-b border-white/10">
                        <span className="text-gray-400 capitalize">{room.replace(/([A-Z])/g,' $1').trim()}</span>
                        <span className="text-white">{size}</span>
                      </div>
                    ))}
                  </div>
                </div>
 
                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-light text-white mb-3">Premium Features</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {currentUnit?.features.map((feature, idx) => (
                      <motion.div key={idx} className="flex items-center gap-2 text-gray-400 text-sm"
                        initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay: idx*0.05 }}>
                        <Sparkles size={14} className="text-accent-gold"/>
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
 
                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button className="flex-1 px-8 py-4 bg-accent-gold text-primary-dark rounded-full font-medium tracking-wide hover:bg-accent-gold/90 transition-all"
                    whileHover={{ scale:1.05 }} whileTap={{ scale:0.98 }}>
                    Schedule a Visit
                  </motion.button>
                  <motion.button className="flex-1 px-8 py-4 border border-white/30 text-white rounded-full font-light tracking-wide hover:bg-white/10 transition-all"
                    whileHover={{ scale:1.05 }} whileTap={{ scale:0.98 }}>
                    Download Brochure
                  </motion.button>
                </div>
 
                {/* Contact */}
                <div className="mt-8 p-6 bg-gradient-to-r from-accent-gold/10 to-transparent rounded-2xl border border-accent-gold/20">
                  <p className="text-accent-gold text-sm tracking-wider mb-2">EXCLUSIVE SALES PARTNER</p>
                  <p className="text-white text-lg">Luxury Real Estate Concierge</p>
                  <p className="text-gray-400 text-sm mt-1">+91 98765 43210 | luxury@horizongrove.com</p>
                  <Link to="/admin/floor-plans" className="inline-block mt-3 text-xs text-gray-400 hover:text-accent-gold">
                    Admin: Manage AI floor plans
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
 
      {/* ── Comparison Table ──────────────────────────────────── */}
      <div className="px-8 md:px-16 lg:px-24 py-16 bg-secondary-dark">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.8 }} viewport={{ once:true }}>
          <h3 className="text-3xl md:text-4xl font-light text-white text-center mb-12">Compare All Residences</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/20">
                  {['Configuration','Area (sq ft)','Bedrooms','Bathrooms','Balconies','Parking','Starting Price'].map(h => (
                    <th key={h} className="py-4 px-6 text-white font-light">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {apartmentTypes.map((unit, idx) => (
                  <motion.tr key={unit.id}
                    className="border-b border-white/10 hover:bg-white/5 transition-colors cursor-pointer"
                    initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
                    transition={{ delay: idx*0.1 }} viewport={{ once:true }}
                    onClick={() => handleSelectUnit(unit.id)}>
                    <td className="py-4 px-6 text-accent-gold font-medium">{unit.id === 'PENTHOUSE' ? 'PENTHOUSE' : `${unit.id} APT`}</td>
                    <td className="py-4 px-6 text-gray-300">{unit.size}</td>
                    <td className="py-4 px-6 text-gray-300">{unit.bedrooms}</td>
                    <td className="py-4 px-6 text-gray-300">{unit.bathrooms}</td>
                    <td className="py-4 px-6 text-gray-300">{unit.balcony}</td>
                    <td className="py-4 px-6 text-gray-300">{unit.parking}</td>
                    <td className="py-4 px-6 text-accent-gold">{unit.price}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
 
      {/* ── Virtual Tour CTA ──────────────────────────────────── */}
      <div className="px-8 md:px-16 lg:px-24 py-20 text-center">
        <motion.div initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }}
          transition={{ duration:0.8 }} viewport={{ once:true }}>
          <h3 className="text-3xl md:text-4xl font-light text-white mb-4">Experience the residence virtually</h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Take a 360° virtual tour of our luxurious apartments and experience the space before you visit
          </p>
          <motion.button
            className="px-10 py-4 bg-transparent border-2 border-accent-gold text-accent-gold rounded-full font-medium tracking-wide hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
            whileHover={{ scale:1.05 }} whileTap={{ scale:0.98 }}>
            Launch Virtual Tour
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
 
export default ApartmentsPage;
 
