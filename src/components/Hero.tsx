import React from 'react';
import { RESTAURANT_INFO, RESTAURANT_IMAGES } from '../data/restaurantData';
import { Utensils, MessageCircle, Star, ChevronDown, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenCardapio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenCardapio }) => {
  return (
    <section id="inicio" className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#2C1810]">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={RESTAURANT_IMAGES.pizzaCatupiry}
          alt="Rodízio de Pizzas Donna Luíza"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-75"
          loading="eager"
        />
        {/* Dark Wine Vignette Gradient Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810] via-[#2C1810]/75 to-[#721121]/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center text-white">
        {/* Google Ratings Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-[#C5A059]/60 shadow-lg mb-6"
        >
          <div className="flex items-center text-[#FFD700]">
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current opacity-80" />
          </div>
          <span className="font-bold text-sm text-[#F3E5AB]">⭐ 4,5 estrelas</span>
          <span className="text-[#C5A059]">•</span>
          <span className="text-xs sm:text-sm text-gray-200 font-medium">
            Mais de 3.700 avaliações no Google
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif-title text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#FAF7F2] drop-shadow-md mb-6 leading-tight"
        >
          Donna Luíza <br className="hidden sm:inline" />
          <span className="text-[#F3E5AB]">
            Restaurante e Pizzaria
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-xl text-[#FAF7F2]/90 font-light leading-relaxed mb-8 sm:mb-10 drop-shadow"
        >
          {RESTAURANT_INFO.tagline}
        </motion.p>

        {/* Key USPs list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F3E5AB] mb-10"
        >
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> 35+ Sabores de Pizzas
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> Sorvete Incluso no Rodízio
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> Buffet de Almoço por Quilo ou Livre
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> Lindóia Shopping (2º Piso)
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={onOpenCardapio}
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-[#2C1810] bg-[#C5A059] hover:bg-[#B08C48] rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
          >
            <Utensils className="w-5 h-5 text-[#2C1810] group-hover:scale-110 transition-transform" />
            <span>Ver Cardápio</span>
          </button>

          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
          >
            <MessageCircle className="w-5 h-5 fill-current text-white group-hover:scale-110 transition-transform" />
            <span>Reservar pelo WhatsApp</span>
          </button>
        </motion.div>
      </div>

      {/* Animated Scroll Arrow */}
      <a
        href="#sobre"
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 text-[#C5A059] hover:text-[#F3E5AB] transition-colors flex flex-col items-center gap-1 group cursor-pointer"
        aria-label="Rolar para baixo"
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold opacity-80 group-hover:opacity-100">
          Descubra Mais
        </span>
        <div className="p-1.5 rounded-full bg-black/40 backdrop-blur-xs border border-[#C5A059]/40 group-hover:border-[#F3E5AB] animate-bounce">
          <ChevronDown className="w-5 h-5" />
        </div>
      </a>
    </section>
  );
};
