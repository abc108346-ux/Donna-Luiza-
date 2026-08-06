import React from 'react';
import { Clock, Sun, Moon, CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HorariosProps {
  onOpenReservation: () => void;
}

export const Horarios: React.FC<HorariosProps> = ({ onOpenReservation }) => {
  return (
    <section className="py-16 bg-[#F5EFEB] border-y border-[#EAD39C]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#721121]/10 text-[#721121] text-xs font-bold uppercase tracking-wider mb-2">
            <Clock className="w-4 h-4" />
            <span>Planeje Sua Visita</span>
          </div>
          <h2 className="font-serif-title text-3xl font-bold text-[#2C1810]">
            Horários de Funcionamento
          </h2>
          <p className="text-xs sm:text-sm text-[#5C3A21] mt-1">
            Aberto diariamente para almoço e de segunda a sábado para o rodízio noturno.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Lunch Shift */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white border border-[#EAD39C] shadow-sm hover:shadow-md transition-all flex items-start gap-4"
          >
            <div className="p-3.5 rounded-xl bg-amber-500/10 text-amber-600 shrink-0">
              <Sun className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#721121]">
                Buffet de Almoço
              </span>
              <h3 className="font-serif-title font-bold text-xl text-[#2C1810] mt-0.5">
                Segunda a Domingo
              </h3>
              <p className="font-bold text-lg text-[#721121] mt-1">
                11h30 às 15h
              </p>
              <p className="text-xs text-[#5C3A21] mt-1">
                Buffet livre ou por quilo com saladas frescas e pratos quentes.
              </p>
            </div>
          </motion.div>

          {/* Dinner Shift */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-white border border-[#EAD39C] shadow-sm hover:shadow-md transition-all flex items-start gap-4"
          >
            <div className="p-3.5 rounded-xl bg-[#721121]/10 text-[#721121] shrink-0">
              <Moon className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#721121]">
                Rodízio de Pizzas
              </span>
              <h3 className="font-serif-title font-bold text-xl text-[#2C1810] mt-0.5">
                Segunda a Sábado
              </h3>
              <p className="font-bold text-lg text-[#721121] mt-1">
                18h30 às 22h
              </p>
              <p className="text-xs text-[#5C3A21] mt-1">
                Mais de 35 sabores, sorvete, saladas e batata frita à vontade.
              </p>
            </div>
          </motion.div>

        </div>

        <div className="text-center mt-8">
          <button
            onClick={onOpenReservation}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#721121] text-white font-bold text-xs sm:text-sm hover:bg-[#5C0A17] transition-all shadow-md"
          >
            <CalendarCheck className="w-4 h-4 text-[#F3E5AB]" />
            <span>Garantir Mesa para Seu Horário</span>
          </button>
        </div>

      </div>
    </section>
  );
};
