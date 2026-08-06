import React, { useState } from 'react';
import { REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { Star, MessageSquare, ChevronLeft, ChevronRight, CheckCircle, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Avaliacoes: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="avaliacoes" className="py-20 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Google Score Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#721121] text-xs font-bold uppercase tracking-wider border border-[#EAD39C] shadow-xs mb-3">
            <span className="text-base">Google</span>
            <span>• Avaliações Reais</span>
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#2C1810]">
            O que dizem nossos clientes
          </h2>

          {/* Rating Summary Banner */}
          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-4 bg-white p-4 sm:px-8 sm:py-4 rounded-2xl border border-[#C5A059]/40 shadow-md">
            <div className="flex items-center gap-2">
              <span className="font-serif-title font-extrabold text-4xl text-[#721121]">4.5</span>
              <div>
                <div className="flex text-[#FFD700]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-gray-500 font-medium">Classificação Excelente</span>
              </div>
            </div>
            <div className="hidden sm:block h-8 w-px bg-gray-200" />
            <div className="text-xs sm:text-sm text-[#5C3A21] font-semibold text-center sm:text-left">
              Mais de <span className="text-[#721121] font-bold text-base">3.700 avaliações</span> no Google Maps!
            </div>
          </div>
        </div>

        {/* Carousel / Card Presentation */}
        <div className="max-w-4xl mx-auto relative px-2 sm:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-[#EAD39C] shadow-xl relative"
            >
              {/* Google Verified Badge top right */}
              <div className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4285F4]/10 text-[#4285F4] text-xs font-bold">
                <CheckCircle className="w-4 h-4 fill-current text-white" />
                <span>Avaliação do Google</span>
              </div>

              {/* Stars */}
              <div className="flex text-[#FFD700] mb-4">
                {[...Array(REVIEWS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Comment */}
              <p className="font-serif-title text-lg sm:text-2xl text-[#2C1810] italic leading-relaxed mb-6">
                "{REVIEWS[currentIndex].comment}"
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-4 border-t border-[#EAD39C]/40">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#721121] to-[#C5A059] text-white flex items-center justify-center font-bold text-lg font-serif-title shadow">
                    {REVIEWS[currentIndex].author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-[#2C1810]">
                      {REVIEWS[currentIndex].author}
                    </h4>
                    <span className="text-xs text-[#5C3A21]">
                      {REVIEWS[currentIndex].visitType} • {REVIEWS[currentIndex].date}
                    </span>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1 text-xs text-gray-400">
                  <ThumbsUp className="w-4 h-4 text-[#721121]" />
                  <span>Recomendado</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white border border-[#C5A059] text-[#721121] hover:bg-[#721121] hover:text-white transition-all shadow-md focus:outline-none"
              aria-label="Avaliação anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots indicator */}
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-[#721121]' : 'w-2.5 bg-[#C5A059]/40'
                  }`}
                  aria-label={`Ir para avaliação ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white border border-[#C5A059] text-[#721121] hover:bg-[#721121] hover:text-white transition-all shadow-md focus:outline-none"
              aria-label="Próxima avaliação"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
