import React from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { Utensils, Clock, Salad, Check, ChevronRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface BuffetProps {
  onOpenReservation: () => void;
  onOpenCardapio: () => void;
  onOpenImage: (src: string, title: string, caption: string) => void;
}

export const BuffetAlmoco: React.FC<BuffetProps> = ({
  onOpenReservation,
  onOpenCardapio,
  onOpenImage,
}) => {
  return (
    <section id="buffet" className="py-20 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721121]/10 text-[#721121] text-xs font-bold uppercase tracking-wider mb-3">
            <Salad className="w-4 h-4" />
            <span>Atendimento Diurno • Almoço</span>
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#2C1810]">
            Buffet de Almoço
          </h2>
          <p className="text-[#5C3A21] text-base sm:text-lg mt-3 font-light leading-relaxed">
            Sabores preparados diariamente com ingredientes selecionados, variedade e qualidade para toda a família.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Two Price Cards */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Card 1: Seg a Sex */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-2xl bg-white border-2 border-[#EAD39C] shadow-md hover:shadow-xl transition-all relative"
            >
              <div className="flex items-center justify-between border-b border-[#EAD39C]/40 pb-3 mb-4">
                <div>
                  <h3 className="font-serif-title font-bold text-lg text-[#2C1810]">
                    Segunda a Sexta-feira
                  </h3>
                  <span className="text-xs text-[#721121] font-semibold">(exceto feriados)</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FAF7F2] text-xs text-[#5C3A21] font-medium border border-[#C5A059]/30">
                  11h30 às 15h
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#EAD39C]/40 text-center">
                  <span className="block text-xs text-[#5C3A21] uppercase font-semibold">Buffet Livre</span>
                  <span className="font-serif-title font-bold text-2xl sm:text-3xl text-[#721121] mt-1 block">
                    R$ 41,90
                  </span>
                  <span className="text-[10px] text-gray-500">por pessoa</span>
                </div>

                <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#EAD39C]/40 text-center">
                  <span className="block text-xs text-[#5C3A21] uppercase font-semibold">Por 100g</span>
                  <span className="font-serif-title font-bold text-2xl sm:text-3xl text-[#2C1810] mt-1 block">
                    R$ 9,79
                  </span>
                  <span className="text-[10px] text-gray-500">a cada 100g</span>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Sab, Dom e Feriados */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-2xl bg-[#721121] text-white shadow-xl relative"
            >
              <div className="flex items-center justify-between border-b border-[#C5A059]/40 pb-3 mb-4">
                <div>
                  <h3 className="font-serif-title font-bold text-lg text-[#F3E5AB]">
                    Sábado, Domingo e Feriados
                  </h3>
                  <span className="text-xs text-gray-200 font-medium">Almoço Especial de Fim de Semana</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-[#F3E5AB] font-medium border border-white/20">
                  11h30 às 15h
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/20 p-4 rounded-xl border border-[#C5A059]/40 text-center">
                  <span className="block text-xs text-[#F3E5AB] uppercase font-semibold">Buffet Livre</span>
                  <span className="font-serif-title font-bold text-2xl sm:text-3xl text-[#FFD700] mt-1 block">
                    R$ 55,90
                  </span>
                  <span className="text-[10px] text-gray-300">por pessoa</span>
                </div>

                <div className="bg-black/20 p-4 rounded-xl border border-[#C5A059]/40 text-center">
                  <span className="block text-xs text-[#F3E5AB] uppercase font-semibold">Por 100g</span>
                  <span className="font-serif-title font-bold text-2xl sm:text-3xl text-white mt-1 block">
                    R$ 10,79
                  </span>
                  <span className="text-[10px] text-gray-300">a cada 100g</span>
                </div>
              </div>
            </motion.div>

            {/* CTA Action */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenReservation}
                className="flex-1 py-4 px-6 rounded-xl font-bold text-base text-white bg-[#721121] hover:bg-[#5C0A17] shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
              >
                <span>Venha Almoçar Conosco</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenCardapio}
                className="py-4 px-6 rounded-xl font-semibold text-sm text-[#4A2E1B] bg-white border border-[#C5A059]/60 hover:bg-[#F5EFEB] shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <Utensils className="w-4 h-4 text-[#721121]" />
                <span>Ver Opções do Buffet</span>
              </button>
            </div>

          </div>

          {/* Right Column: Large Buffet Photo */}
          <div className="lg:col-span-6">
            <div className="relative group rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white">
              <img
                src={RESTAURANT_IMAGES.buffet}
                alt="Buffet de Almoço Donna Luíza"
                className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                loading="lazy"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.buffet,
                    'Buffet de Almoço Completo',
                    'Saladas selecionadas, pratos quentes e farofas especiais.'
                  )
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                <span className="text-xs uppercase tracking-wider font-bold text-[#F3E5AB]">
                  Frescor & Qualidade
                </span>
                <h3 className="font-serif-title text-xl font-bold mt-1">
                  Saladas Crocantes & Pratos Especiais
                </h3>
                <p className="text-xs text-gray-200 mt-1">
                  Servido diariamente no 2º Piso do Lindóia Shopping.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
