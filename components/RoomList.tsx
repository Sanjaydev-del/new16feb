import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const rooms = [
  { 
    id: '01', 
    name: 'Classic Collection', 
    price: '€120',
    description: 'Contemporary comfort.',
    img: 'https://images.unsplash.com/photo-1616594039964-40891a909d99?q=80&w=2070&auto=format&fit=crop'
  },
  { 
    id: '02', 
    name: 'Premium Suites', 
    price: '€210', 
    description: 'Expansive living spaces.',
    img: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1974&auto=format&fit=crop'
  },
  { 
    id: '03', 
    name: 'Luxury Loft', 
    price: '€280', 
    description: 'Architecture meets comfort.',
    img: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: '04', 
    name: 'Presidential', 
    price: '€320', 
    description: 'The pinnacle of living.',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop'
  },
];

const RoomList: React.FC = () => {
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const listRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (listRef.current) {
      const rect = listRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section 
      ref={listRef}
      onMouseMove={handleMouseMove}
      className="relative py-32 px-4 md:px-20 bg-paper overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-20 border-b border-stone/20 pb-8">
          <h2 className="font-serif text-5xl md:text-7xl text-ink">Accommodation</h2>
          <span className="font-sans text-xs uppercase tracking-widest text-stone mb-2">( 4 Categories )</span>
        </div>

        <div className="relative z-10">
          {rooms.map((room, index) => (
            <div 
              key={room.id}
              onMouseEnter={() => setHoveredRoom(index)}
              onMouseLeave={() => setHoveredRoom(null)}
              className="group relative flex items-center justify-between py-12 border-b border-stone/20 cursor-pointer transition-colors duration-300 hover:border-terracotta"
              data-hover="VIEW"
            >
              <div className="flex items-baseline space-x-12">
                <span className="font-sans text-xs text-stone group-hover:text-terracotta transition-colors">/{room.id}</span>
                <h3 className="font-serif text-4xl md:text-6xl text-ink group-hover:translate-x-4 transition-transform duration-500 ease-out">
                  {room.name}
                </h3>
              </div>
              <div className="hidden md:flex flex-col items-end">
                <span className="font-sans text-sm text-ink mb-1 group-hover:text-terracotta transition-colors">{room.price}</span>
                <span className="font-sans text-xs text-stone uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Per Night
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Reveal Image */}
        <div className="pointer-events-none absolute top-0 left-0 w-full h-full z-0 hidden md:block">
          <AnimatePresence mode='wait'>
            {hoveredRoom !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  x: mousePos.x + 50,
                  y: mousePos.y - 150
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute w-[400px] h-[300px] overflow-hidden rounded-sm"
              >
                <img 
                  src={rooms[hoveredRoom].img} 
                  alt={rooms[hoveredRoom].name}
                  className="w-full h-full object-cover grayscale-[20%] contrast-125"
                />
                <div className="absolute bottom-0 left-0 w-full bg-ink/80 p-4 backdrop-blur-md">
                   <p className="font-sans text-paper text-xs uppercase tracking-widest">
                     {rooms[hoveredRoom].description}
                   </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default RoomList;