import React from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { Pizza, Sparkles, Check, Clock, Calendar, ArrowRight, IceCream, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';

interface RodizioProps {
  onOpenReservation: () => void;
  onOpenCardapio: () => void;
  onOpenImage: (src: string, title: string, caption: string) => void;
}

export const RodizioPizzas: React.FC<RodizioProps> = ({
  onOpenReservation,
  onOpenCardapio,
  onOpenImage,
}) => {
  return (
    <section id="rodizio" className="py-20 bg-[#2C1810] text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#721121]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Collage / Large Pizza Photo */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative group rounded-3xl overflow-hidden border-4 border-[#C5A059]/50 shadow-2xl bg-black">
              <img
                src={RESTAURANT_IMAGES.pizzaCatupiry}
                alt="Rodízio de Pizzas Donna Luíza"
                className="w-full h-[400px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                loading="lazy"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.pizzaCatupiry,
                    'Pizza Catupiry no Rodízio',
                    'Massa fina, molho especial e catupiry em grade quentinho.'
                  )
                }
              />
              <div className="absolute top-4 left-4 bg-[#721121]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#C5A059]/40 text-xs font-bold text-[#F3E5AB] flex items-center gap-1.5 shadow-lg">
                <Sparkles className="w-4 h-4 text-[#FFD700]" />
                <span>35+ Sabores Inclusos</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-xs text-white">
                Toque para ampliar 🔍
              </div>
            </div>

            {/* Thumbnail preview row */}
            <div className="grid grid-cols-3 gap-3">
              <img
                src={RESTAURANT_IMAGES.pizzaPortuguesa}
                alt="Pizza Portuguesa"
                className="h-24 w-full object-cover rounded-xl border-2 border-[#C5A059]/30 hover:border-[#F3E5AB] transition-all cursor-pointer hover:scale-105"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.pizzaPortuguesa,
                    'Seleção de Pizzas Salgadas',
                    'Pizzas com ingredientes selecionados e massa crocante.'
                  )
                }
              />
              <img
                src={RESTAURANT_IMAGES.pizzaPesto}
                alt="Pizza Pesto"
                className="h-24 w-full object-cover rounded-xl border-2 border-[#C5A059]/30 hover:border-[#F3E5AB] transition-all cursor-pointer hover:scale-105"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.pizzaPesto,
                    'Pizza Pesto de Manjericão',
                    'Sabores artesanais especiais preparados hora a hora.'
                  )
                }
              />
              <img
                src={RESTAURANT_IMAGES.sobremesa}
                alt="Pizza Doce"
                className="h-24 w-full object-cover rounded-xl border-2 border-[#C5A059]/30 hover:border-[#F3E5AB] transition-all cursor-pointer hover:scale-105"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.sobremesa,
                    'Pizza Doce & Sorvete',
                    'Pizzas doces variadas e sorvete inclusos no valor do rodízio.'
                  )
                }
              />
            </div>
          </div>

          {/* Right Column: Information & Pricing Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721121] text-[#F3E5AB] text-xs font-bold uppercase tracking-wider border border-[#C5A059]/40">
              <Pizza className="w-4 h-4" />
              <span>Destaque Noturno</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#FAF7F2] leading-tight">
              Rodízio de Pizzas
            </h2>

            <blockquote className="border-l-4 border-[#C5A059] pl-4 italic text-lg sm:text-xl text-[#F3E5AB] font-serif-title">
              "Um jantar completo para quem quer sair satisfeito."
            </blockquote>

            <p className="text-gray-300 text-base leading-relaxed">
              Mais de 35 sabores entre salgadas e doces, acompanhadas de <strong className="text-white">sorvete</strong>, <strong className="text-white">saladas frescas</strong> e <strong className="text-white">batata frita crocante à vontade</strong>.
            </p>

            {/* Included highlights list */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center font-bold">✓</div>
                <span>Mais de 35 Sabores</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center font-bold">✓</div>
                <span>Sorvete Incluso</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center font-bold">✓</div>
                <span>Batata Frita à Vontade</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center font-bold">✓</div>
                <span>Saladas à Vontade</span>
              </div>
            </div>

            {/* Premium Price Card */}
            <motion.div
              initial={{ scale: 0.98 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-[#3D2314] border-2 border-[#C5A059] shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-[#C5A059] text-[#2C1810] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                Valores Atualizados
              </div>

              <h3 className="font-serif-title font-bold text-lg text-[#F3E5AB] mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#C5A059]" />
                Segunda a Sábado — 18h30 às 22h
              </h3>

              <div className="space-y-4">
                {/* Weekday Price */}
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#C5A059]/30">
                  <div>
                    <span className="block font-semibold text-sm text-white">Segunda a Quinta-feira</span>
                    <span className="text-xs text-gray-300">Rodízio Completo com acompanhamentos</span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif-title font-bold text-2xl text-[#F3E5AB]">R$ 52,90</span>
                    <span className="block text-[11px] text-gray-300">por pessoa</span>
                  </div>
                </div>

                {/* Weekend Price */}
                <div className="flex flex-wrap items-center justify-between">
                  <div>
                    <span className="block font-semibold text-sm text-white">Sexta-feira, Sábado e Feriados</span>
                    <span className="text-xs text-gray-300">Rodízio Premium com atendimento especial</span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif-title font-bold text-2xl text-[#FFD700]">R$ 62,90</span>
                    <span className="block text-[11px] text-gray-300">por pessoa</span>
                  </div>
                </div>
              </div>

              {/* Big CTA Button */}
              <div className="mt-6 pt-4 border-t border-[#C5A059]/30 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onOpenReservation}
                  className="flex-1 py-3.5 px-6 rounded-xl font-bold text-base text-[#2C1810] bg-[#C5A059] hover:bg-[#B08C48] shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <span>Reservar Agora</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={onOpenCardapio}
                  className="py-3.5 px-5 rounded-xl font-semibold text-xs sm:text-sm text-[#F3E5AB] bg-white/10 hover:bg-white/20 border border-[#C5A059]/40 transition-colors flex items-center justify-center gap-1.5"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Ver Sabores</span>
                </button>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
