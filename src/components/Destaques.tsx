import React from 'react';
import { HIGHLIGHTS } from '../data/restaurantData';
import { motion } from 'motion/react';

export const Destaques: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] border-y border-[#EAD39C]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#721121] uppercase tracking-widest bg-[#721121]/10 px-3 py-1 rounded-full">
            Por que nos escolher
          </span>
          <h2 className="font-serif-title text-2xl sm:text-4xl font-bold text-[#2C1810] mt-3">
            Diferenciais que encantam nossos clientes
          </h2>
          <p className="text-[#5C3A21] text-sm sm:text-base mt-2">
            Tudo pensado para proporcionar uma refeição deliciosa, completa e inesquecível.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="p-6 rounded-2xl bg-white border border-[#EAD39C]/60 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border border-[#C5A059]/40 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-xs">
                  {item.icon}
                </div>
                <h3 className="font-serif-title font-bold text-lg text-[#2C1810] mb-2 group-hover:text-[#721121] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C3A21] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
