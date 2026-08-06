import React from 'react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { IceCream, Sparkles, Heart, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

interface SobremesasProps {
  onOpenImage: (src: string, title: string, caption: string) => void;
  onOpenCardapio: () => void;
}

export const Sobremesas: React.FC<SobremesasProps> = ({ onOpenImage, onOpenCardapio }) => {
  const desserts = [
    {
      title: 'Pizza Doce de Morango com Chocolate',
      tag: 'Incluso no Rodízio',
      desc: 'Massa fina, base cremosa, fios de chocolate nobre e morangos frescos selecionados.',
      img: RESTAURANT_IMAGES.sobremesa
    },
    {
      title: 'Buffet de Sorvete Livre',
      tag: 'Cortesia no Rodízio',
      desc: 'Diversos sabores de sorvete cremoso inclusos no valor do rodízio para você se servir à vontade.',
      img: RESTAURANT_IMAGES.sobremesa // using sweet pizza / dessert imagery
    },
    {
      title: 'Pizzas Doces Especiais',
      tag: 'Mais de 8 Sabores',
      desc: 'Doce de Leite com Banana, Prestígio, Romeu e Julieta, Confeti e muito mais.',
      img: RESTAURANT_IMAGES.sobremesa
    }
  ];

  return (
    <section id="sobremesas" className="py-20 bg-[#FAF7F2] relative overflow-hidden border-t border-[#EAD39C]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721121]/10 text-[#721121] text-xs font-bold uppercase tracking-wider mb-3">
            <IceCream className="w-4 h-4" />
            <span>O Toque Final Perfeito</span>
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#2C1810]">
            Sobremesas
          </h2>
          <p className="text-[#5C3A21] text-base sm:text-lg mt-3 font-light leading-relaxed">
            Depois de um almoço especial ou de um rodízio completo, aproveite nossas deliciosas sobremesas.
          </p>
        </div>

        {/* Featured Dessert Card & Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Dessert Image Display */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white"
            >
              <img
                src={RESTAURANT_IMAGES.sobremesa}
                alt="Sobremesa Pizza Doce Donna Luíza"
                className="w-full h-[400px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                loading="lazy"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.sobremesa,
                    'Pizza Doce de Morango com Chocolate',
                    'Morangos frescos, calda de chocolate nobre e creme de avelã.'
                  )
                }
              />
              <div className="absolute top-4 left-4 bg-[#721121] text-[#F3E5AB] font-bold text-xs uppercase px-3 py-1.5 rounded-full shadow border border-[#C5A059]/40 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
                <span>Sorvete & Pizzas Doces Inclusos</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                <h3 className="font-serif-title text-2xl font-bold">
                  Pizza Doce de Morango com Chocolate
                </h3>
                <p className="text-sm text-gray-200 mt-1 max-w-xl">
                  Uma combinação irresistível de morangos selecionados, chocolate cremoso e massa leve. Cortesia no rodízio noturno!
                </p>
              </div>
            </motion.div>
          </div>

          {/* Dessert Options List */}
          <div className="lg:col-span-5 space-y-6">
            {desserts.map((d, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-2xl bg-white border border-[#EAD39C]/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#721121]/10 text-[#721121] flex items-center justify-center font-bold shrink-0 text-xl">
                  🍦
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif-title font-bold text-base text-[#2C1810]">{d.title}</h4>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#5C3A21]">
                      {d.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C3A21] mt-1 leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            <button
              onClick={onOpenCardapio}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-[#721121] bg-[#721121]/10 hover:bg-[#721121]/20 border border-[#721121]/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Ver Todos os Sabores Doces no Cardápio</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
