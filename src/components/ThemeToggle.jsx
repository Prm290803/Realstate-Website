// components/ThemeToggle.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 bg-theme-secondary/80 border-theme-medium hover:border-theme-strong"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, rotate: -180 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: 0.2 
      }}
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        {/* Sun Icon */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: theme === 'dark' ? 0 : 1,
            rotate: theme === 'dark' ? 90 : 0,
            scale: theme === 'dark' ? 0 : 1
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            className="w-5 h-5"
          >
            <circle 
              cx="12" 
              cy="12" 
              r="4" 
              className="fill-theme-accent"
            />
            <path 
              d="M12 2v2M12 20v2M4 12H2M22 12h-2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M17.66 6.34l1.41-1.41M4.93 19.07l1.41-1.41" 
              className="stroke-theme-accent" 
              strokeWidth="2" 
              strokeLinecap="round" 
            />
          </svg>
        </motion.div>
        
        {/* Moon Icon */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: theme === 'dark' ? 1 : 0,
            rotate: theme === 'dark' ? 0 : -90,
            scale: theme === 'dark' ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            className="w-5 h-5"
          >
            <path 
              d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" 
              className="fill-theme-accent"
            />
          </svg>
        </motion.div>
      </div>
      
      {/* Ripple effect on click */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-theme-accent"
        initial={{ scale: 1, opacity: 0 }}
        whileTap={{ scale: 1.5, opacity: 0.3 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
};

export default ThemeToggle;