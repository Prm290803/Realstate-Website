// src/components/StatsSection.jsx
import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { projectStats } from '../data/projectContent';

// Custom counter component without external dependencies
const CountUp = ({ end, duration = 2.5, suffix = '', prefix = '', decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, amount: 0.5 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      let startTime = null;
      const startValue = 0;
      const endValue = end;

      const animateCount = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        const currentCount = startValue + (endValue - startValue) * progress;
        setCount(currentCount);
        
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(endValue);
        }
      };
      
      requestAnimationFrame(animateCount);
    }
  }, [isInView, end, duration, hasAnimated]);

  const formattedValue = decimals > 0 ? count.toFixed(decimals) : Math.floor(count);
  
  return (
    <span ref={elementRef}>
      {prefix}{formattedValue}{suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="border-y border-white/5 bg-primary-dark px-5 py-18 sm:px-6 md:px-12 md:py-24 lg:px-24">
      <div className="grid grid-cols-12 gap-8">
        {projectStats.map((stat, idx) => {
          const rawValue = stat.value.replace(/[^\d.]/g, '');
          const numeric = Number(rawValue);
          const suffix = stat.value.replace(rawValue, '');
          const decimals = rawValue.includes('.') ? 1 : 0;

          return (
          <motion.div 
            key={stat.label}
            className="col-span-12 sm:col-span-6 md:col-span-3 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="text-4xl font-light text-white sm:text-5xl md:text-6xl">
              {isInView && (
                <CountUp 
                  end={numeric} 
                  duration={2.5} 
                  suffix={suffix}
                  decimals={decimals}
                />
              )}
            </div>
            <div className="w-12 h-px bg-accent-gold/50 mx-auto my-4"></div>
            <p className="text-gray-400 text-sm tracking-wide">{stat.label}</p>
          </motion.div>
        )})}
      </div>
    </section>
  );
};

export default StatsSection;
