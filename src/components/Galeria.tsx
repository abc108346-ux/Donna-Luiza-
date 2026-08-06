import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { Camera, Maximize2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface GaleriaProps {
  onOpenImage: (src: string, title: string, caption: string) => void;
}

export const Galeria: React.FC<GaleriaProps> = ({ onOpenImage }) => {
  const [filter, setFilter] = useState<'todos' | 'ambiente' | 'buffet' | 'pizzas' | 'sobremesas'>('todos');

  const filteredItems = filter === 'todos' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <section id="galeria" className="py-20 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721121]/10 text-[#721121] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-4 h-4" />
            <span>Nossa Galeria Reais</span>
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#2C1810]">
            Fotos do Restaurante & Pratos
          </h2>
          <p className="text-[#5C3A21] text-base sm:text-lg mt-2 font-light">
            Conheça de perto a atmosfera acolhedora, o buffet e a tentadora seleção do nosso rodízio.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'todos', label: 'Todas as Fotos' },
            { id: 'pizzas', label: 'Rodízio de Pizzas' },
            { id: 'buffet', label: 'Buffet de Almoço' },
            { id: 'sobremesas', label: 'Sobremesas' },
            { id: 'ambiente', label: 'Ambiente' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                filter === cat.id
                  ? 'bg-[#721121] text-[#F3E5AB] shadow-md'
                  : 'bg-white text-[#4A2E1B] hover:bg-[#F5EFEB] border border-[#EAD39C]/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border-2 border-white bg-white cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
              onClick={() => onOpenImage(item.src, item.title, item.caption)}
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-gray-100">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#721121] px-2.5 py-0.5 rounded-full text-[#F3E5AB]">
                    {item.category}
                  </span>
                  <div className="p-1.5 rounded-full bg-white/20 backdrop-blur-xs">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="font-serif-title font-bold text-lg leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-200 mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
