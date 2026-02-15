import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Generate particles
  const particles = useMemo(() => {
    return [...Array(60)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="relative w-full h-[120vh] bg-paper flex flex-col justify-center items-center overflow-hidden">
      
      {/* Morphing Background Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Blob 1 */}
        <div className="absolute top-[10%] left-[15%] w-[50vw] h-[50vw] bg-terracotta/10 mix-blend-multiply filter blur-[80px] animate-blob"></div>
        {/* Blob 2 */}
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-stone/20 mix-blend-multiply filter blur-[60px] animate-blob" style={{ animationDelay: '2s', animationDirection: 'reverse' }}></div>
        {/* Blob 3 */}
        <div className="absolute -bottom-[10%] left-[30%] w-[55vw] h-[55vw] bg-sand mix-blend-multiply filter blur-[90px] animate-blob" style={{ animationDelay: '4s' }}></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-paper/40 via-transparent to-paper/40 z-0"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
         {particles.map((p) => (
           <div 
             key={p.id}
             className="absolute rounded-full bg-terracotta/40"
             style={{
               left: `${p.left}%`,
               top: `${p.top}%`,
               width: `${p.size}px`,
               height: `${p.size}px`,
               animation: `float ${p.duration}s ease-in-out infinite`,
               animationDelay: `${p.delay}s`
             }}
           />
         ))}
      </div>

      {/* Foreground Text Mask Effect */}
      <motion.div 
        style={{ y: yText }}
        className="relative z-20 flex flex-col items-center justify-center w-full"
      >
        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[18vw] leading-[0.85] text-ink text-center tracking-tighter mix-blend-multiply opacity-90"
          >
            KASKADY
          </motion.h1>
        </div>
        
        <div className="overflow-hidden mt-4">
          <motion.p 
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-xs md:text-sm uppercase tracking-[0.5em] text-ink/60"
          >
            Sanctuary of Senses • Est. 2005
          </motion.p>
        </div>
      </motion.div>

      {/* Floating Badge */}
      <motion.div 
        style={{ opacity }}
        className="absolute right-[15%] top-[60%] z-30 hidden md:block"
      >
        <div className="relative w-32 h-32 rounded-full border border-ink/10 flex items-center justify-center animate-spin-slow backdrop-blur-sm">
          <svg viewBox="0 0 100 100" width="100" height="100">
            <defs>
              <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
            </defs>
            <text fontSize="11" letterSpacing="2px">
              <textPath xlinkHref="#circle" fill="#1C1C1C">
                LUXURY RESORT • SLIAČ • SLOVAKIA •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-terracotta rounded-full"></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;