import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const options = [
  {
    id: 1,
    title: 'Koliba',
    subtitle: 'Traditional Gastronomy',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop',
    desc: 'Authentic flavors meets modern technique.'
  },
  {
    id: 2,
    title: 'Lobby Bar',
    subtitle: 'Wine & Piano',
    img: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1935&auto=format&fit=crop',
    desc: 'World-class vintages in an intimate setting.'
  },
  {
    id: 3,
    title: 'Terrace',
    subtitle: 'Al Fresco Dining',
    img: 'https://images.unsplash.com/photo-1579619630985-5b8c9d06b6f0?q=80&w=1974&auto=format&fit=crop',
    desc: 'Sunset views and seasonal delicacies.'
  }
];

const DiningCurtain: React.FC = () => {
  const [active, setActive] = useState<number>(1);

  return (
    <section className="bg-paper min-h-screen flex flex-col pt-20">
      <div className="px-8 mb-12 flex justify-between items-end">
        <h2 className="font-serif text-6xl text-ink">Culinary Arts</h2>
        <span className="hidden md:block font-sans text-xs text-stone tracking-widest uppercase">Taste the Region</span>
      </div>

      <div className="flex-1 flex flex-col md:flex-row w-full h-[80vh]">
        {options.map((option) => (
          <motion.div
            key={option.id}
            onMouseEnter={() => setActive(option.id)}
            animate={{ 
              flex: active === option.id ? 3 : 1,
              filter: active === option.id ? 'grayscale(0%)' : 'grayscale(100%)'
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full border-r border-paper/10 overflow-hidden cursor-pointer group"
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-ink">
              <img 
                src={option.img} 
                alt={option.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
              />
            </div>

            {/* Content Content */}
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                 <span className="font-sans text-xs text-paper/80 border border-paper/30 px-3 py-1 rounded-full">0{option.id}</span>
                 <motion.div
                   animate={{ opacity: active === option.id ? 1 : 0, rotate: active === option.id ? 45 : 0 }}
                   className="bg-terracotta p-3 rounded-full text-paper"
                 >
                   <ArrowUpRight size={24} />
                 </motion.div>
              </div>

              <div>
                <motion.h3 
                  className="font-serif text-4xl md:text-6xl text-paper mb-2 origin-left"
                  animate={{ scale: active === option.id ? 1 : 0.8 }}
                >
                  {option.title}
                </motion.h3>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ 
                    opacity: active === option.id ? 1 : 0,
                    height: active === option.id ? 'auto' : 0
                  }}
                  className="overflow-hidden"
                >
                  <p className="font-sans text-sm text-terracotta uppercase tracking-widest mb-4">{option.subtitle}</p>
                  <p className="font-serif text-xl text-paper/80 italic max-w-md">{option.desc}</p>
                </motion.div>
              </div>
            </div>
            
            {/* Overlay for inactive states */}
            <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${active === option.id ? 'opacity-0' : 'opacity-100'}`}></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default DiningCurtain;