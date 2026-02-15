import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const items = [
  { title: "Thermal", img: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=2070&auto=format&fit=crop" },
  { title: "Massage", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" },
  { title: "Sauna", img: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2073&auto=format&fit=crop" },
  { title: "Yoga", img: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=2070&auto=format&fit=crop" },
  { title: "Detox", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1999&auto=format&fit=crop" },
];

const WellnessOrbit: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section ref={containerRef} className="bg-ink text-paper py-32 overflow-hidden min-h-[100vh]">
      <div className="max-w-7xl mx-auto px-8 mb-20 flex flex-col md:flex-row justify-between items-end">
        <div>
           <span className="block font-sans text-terracotta text-xs tracking-[0.4em] mb-4">REJUVENATION</span>
           <h2 className="font-serif text-6xl md:text-8xl">Wellness Orbit</h2>
        </div>
        <p className="font-sans text-stone text-sm max-w-sm mt-8 md:mt-0 leading-relaxed">
          Surrender to the healing powers of nature. Our circular wellness philosophy embraces the eternal cycle of rest and renewal.
        </p>
      </div>

      <div className="relative w-full h-[60vh] flex items-center">
        <motion.div 
          style={{ x }} 
          className="flex space-x-12 md:space-x-24 px-8 md:px-32"
        >
          {items.map((item, i) => (
            <div key={i} className="relative group shrink-0" data-hover="EXPLORE">
              {/* Spinning Text Ring */}
              <div className="absolute -inset-8 md:-inset-12 border border-paper/20 rounded-full animate-spin-slow group-hover:border-terracotta/50 transition-colors duration-500"></div>
              
              <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-transparent group-hover:scale-95 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0"
                />
                
                {/* Center Title */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <h3 className="font-serif text-4xl md:text-5xl text-paper mix-blend-difference z-10">{item.title}</h3>
                </div>
              </div>

              {/* Decorative Number */}
              <span className="absolute -bottom-12 left-1/2 -translate-x-1/2 font-sans text-xs text-stone">0{i + 1}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WellnessOrbit;