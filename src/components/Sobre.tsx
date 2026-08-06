import React from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { Heart, Sparkles, Award, ShieldCheck, Users, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface SobreProps {
  onOpenImage: (src: string, title: string, caption: string) => void;
}

export const Sobre: React.FC<SobreProps> = ({ onOpenImage }) => {
  const pillars = [
    { icon: Award, title: 'Tradição Gaúcha', text: 'Anos de dedicação oferecendo alta gastronomia com sabor e afeto.' },
    { icon: Sparkles, title: 'Buffet Variado', text: 'Opções diárias renovadas com saladas coloridas e pratos quentes.' },
    { icon: Heart, title: 'Rodízio Completo', text: 'Mais de 35 sabores de pizzas crocantes assadas na temperatura ideal.' },
    { icon: ShieldCheck, title: 'Ingredientes Selecionados', text: 'Insumos frescos, queijos de primeira linha e cortes nobres.' },
    { icon: Users, title: 'Atendimento Elogiado', text: 'Equipe pronta para acolher sua família com carinho e agilidade.' },
    { icon: MapPin, title: 'Ambiente Acolhedor', text: 'Localizado no 2º piso do Lindóia Shopping com total segurança e conforto.' },
  ];

  return (
    <section id="sobre" className="py-20 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721121]/10 text-[#721121] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Nossa História & Tradição</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C1810] leading-tight">
              Uma experiência gastronômica inesquecível em Porto Alegre
            </h2>

            <p className="text-[#5C3A21] text-base sm:text-lg leading-relaxed font-light">
              Localizado no coração do <strong>Lindóia Shopping</strong>, o <strong>Donna Luíza Restaurante e Pizzaria</strong> combina a riqueza da culinária artesanal com um ambiente acolhedor e familiar. Seja no almoço ou no jantar, nosso compromisso é servir qualidade, frescor e muito sabor.
            </p>

            <p className="text-[#5C3A21]/90 text-sm sm:text-base leading-relaxed">
              Durante o dia, oferecemos um <strong>buffet variado de almoço</strong> recheado de opções saudáveis, saladas frescas e pratos quentes. À noite, o espaço se transforma na pizzaria mais elogiada da região, com um <strong>rodízio de pizzas artesanais</strong> com mais de 35 sabores, batata frita e sorvete à vontade.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="p-3.5 rounded-xl bg-white border border-[#EAD39C]/40 shadow-xs hover:shadow-md transition-all flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-[#721121]/10 text-[#721121] shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-[#2C1810]">{item.title}</h3>
                      <p className="text-xs text-[#5C3A21]/80 mt-0.5">{item.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative group rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img
                src={RESTAURANT_IMAGES.ambiente}
                alt="Ambiente do Donna Luíza Restaurante"
                className="w-full h-[420px] sm:h-[480px] object-cover rounded-xl transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                loading="lazy"
                onClick={() =>
                  onOpenImage(
                    RESTAURANT_IMAGES.ambiente,
                    'Ambiente Interno Donna Luíza',
                    'Espaço amplo, climatizado e confortável no Lindóia Shopping.'
                  )
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-xs font-semibold bg-[#721121] px-3 py-1.5 rounded-full shadow">
                  Clique para ampliar a foto
                </span>
              </div>
            </div>

            {/* Floating Info Card */}
            <div className="absolute -bottom-6 -left-6 bg-[#721121] text-white p-5 rounded-2xl shadow-xl border border-[#C5A059]/40 max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-serif-title font-bold text-[#F3E5AB]">3.700+</div>
                <div className="text-xs leading-tight font-medium">
                  Avaliações no Google <br />
                  <span className="text-[#F3E5AB]">⭐⭐⭐⭐⭐ (4.5 estrelas)</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
