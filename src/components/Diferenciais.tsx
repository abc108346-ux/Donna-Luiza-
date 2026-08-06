import React from 'react';
import { Star, ShieldCheck, MapPin, Award, Smile, Utensils, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const Diferenciais: React.FC = () => {
  const list = [
    {
      icon: Utensils,
      title: 'Mais de 35 Sabores no Rodízio',
      desc: 'Salgadas tradicionais, gourmet, especiais e pizzas doces irresistíveis.'
    },
    {
      icon: Sparkles,
      title: 'Buffet Variado Diariamente',
      desc: 'Cardápio de almoço renovado todos os dias com pratos quentes e saladas.'
    },
    {
      icon: ShieldCheck,
      title: 'Ingredientes Frescos',
      desc: 'Seleção rigorosa de queijos nobres, carnes selecionadas e hortifrúti.'
    },
    {
      icon: Smile,
      title: 'Atendimento Elogiado',
      desc: 'Equipe dedicada para garantir que suas pizzas cheguem quentinhas e no tempo certo.'
    },
    {
      icon: Award,
      title: 'Ambiente Confortável',
      desc: 'Salão amplo, climatizado, limpo e decorado com bom gosto.'
    },
    {
      icon: MapPin,
      title: 'Lindóia Shopping',
      desc: 'Localização privilegiada na Av. Assis Brasil com estacionamento e conveniência.'
    },
    {
      icon: Star,
      title: '3.700+ Avaliações no Google',
      desc: 'Nota 4.5 estrelas com milhares de depoimentos reais de satisfação.'
    }
  ];

  return (
    <section className="py-20 bg-[#2C1810] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#F3E5AB] uppercase tracking-widest bg-[#721121] px-3.5 py-1.5 rounded-full border border-[#C5A059]/40">
            Excelência Comprovada
          </span>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#FAF7F2] mt-4">
            Por que somos referência em Porto Alegre
          </h2>
          <p className="text-gray-300 text-base mt-2">
            Tradição, carinho no preparo e aprovação de mais de 3.700 clientes no Google.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {list.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#3D2314] to-[#4A2E1B] border border-[#C5A059]/40 shadow-lg hover:border-[#FFD700] transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#721121] text-[#F3E5AB] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md border border-[#C5A059]/40">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif-title font-bold text-lg text-[#F3E5AB] mb-2 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
