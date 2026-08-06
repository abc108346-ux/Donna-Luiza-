import React from 'react';
import { RESTAURANT_INFO, RESTAURANT_IMAGES } from '../data/restaurantData';
import { MapPin, Phone, MessageCircle, Instagram, Clock, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C1810] text-[#FAF7F2] border-t-4 border-[#C5A059] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C5A059]/30">
          
          {/* Col 1: Logo & Tagline */}
          <div className="space-y-4">
            <a href="#inicio" className="inline-block bg-white p-2 rounded-xl border border-[#C5A059]">
              <img
                src={RESTAURANT_IMAGES.logo}
                alt={RESTAURANT_INFO.name}
                className="h-16 object-contain rounded"
              />
            </a>
            <p className="text-xs text-gray-300 leading-relaxed font-light">
              {RESTAURANT_INFO.tagline}
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-[#F3E5AB]">
              <span>⭐ {RESTAURANT_INFO.googleRating} estrelas no Google</span>
              <span>•</span>
              <span>{RESTAURANT_INFO.googleReviewCount}+ avaliações</span>
            </div>
          </div>

          {/* Col 2: Horários */}
          <div className="space-y-3">
            <h4 className="font-serif-title font-bold text-lg text-[#F3E5AB] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C5A059]" />
              <span>Horários</span>
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div>
                <strong className="block text-white">Almoço (Buffet)</strong>
                <span>{RESTAURANT_INFO.hours.lunch}</span>
              </div>
              <div>
                <strong className="block text-white">Jantar (Rodízio de Pizzas)</strong>
                <span>{RESTAURANT_INFO.hours.dinner}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Endereço */}
          <div className="space-y-3">
            <h4 className="font-serif-title font-bold text-lg text-[#F3E5AB] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Localização</span>
            </h4>
            <div className="text-xs text-gray-300 space-y-1">
              <p className="font-semibold text-white">{RESTAURANT_INFO.name}</p>
              <p>{RESTAURANT_INFO.location}</p>
              <p>{RESTAURANT_INFO.address}</p>
              <p>{RESTAURANT_INFO.city}</p>
            </div>
          </div>

          {/* Col 4: Contato & Social */}
          <div className="space-y-3">
            <h4 className="font-serif-title font-bold text-lg text-[#F3E5AB]">Contato</h4>
            <div className="space-y-2 text-xs text-gray-300">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>{RESTAURANT_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <a 
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappRaw}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:underline text-[#25D366]"
                >
                  {RESTAURANT_INFO.whatsapp}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#E1306C]" />
                <a 
                  href={RESTAURANT_INFO.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:underline text-[#E1306C]"
                >
                  {RESTAURANT_INFO.instagram}
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1 text-[11px]">
            <span>Desenvolvido com sofisticação no Lindóia Shopping</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
