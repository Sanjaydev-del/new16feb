import React from 'react';
import { motion } from 'framer-motion';

const CornerNav: React.FC = () => {
  return (
    <>
      {/* Top Left: Logo */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed top-8 left-8 z-40 mix-blend-difference text-paper"
      >
        <a href="#" className="font-serif text-2xl tracking-tight font-bold">KASKADY.</a>
        <div className="h-[1px] w-full bg-paper mt-1 origin-left transform scale-x-50"></div>
      </motion.div>

      {/* Top Right: Menu Trigger */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="fixed top-8 right-8 z-40 group cursor-pointer"
        data-hover="MENU"
      >
        <div className="flex flex-col items-end space-y-2 mix-blend-difference">
          <span className="w-12 h-[2px] bg-paper transition-all duration-300 group-hover:w-8"></span>
          <span className="w-8 h-[2px] bg-paper transition-all duration-300 group-hover:w-12"></span>
        </div>
      </motion.div>

      {/* Bottom Left: Booking CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="fixed bottom-8 left-8 z-40"
      >
        <button 
          className="bg-ink text-paper px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] hover:bg-terracotta transition-colors duration-500 rounded-sm"
          data-hover="RESERVE"
        >
          Book Your Stay
        </button>
      </motion.div>

      {/* Bottom Right: Language/Info */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="fixed bottom-8 right-8 z-40 flex space-x-6 mix-blend-difference text-paper font-sans text-xs font-bold tracking-widest"
      >
        <a href="#" className="hover:opacity-50 transition-opacity">EN</a>
        <a href="#" className="hover:opacity-50 transition-opacity">SK</a>
        <a href="#" className="hover:opacity-50 transition-opacity">DE</a>
      </motion.div>
    </>
  );
};

export default CornerNav;