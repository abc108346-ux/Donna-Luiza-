import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MapPin, Phone, MessageCircle, Instagram, Navigation, ExternalLink, Clock, Building } from 'lucide-react';

interface LocalizacaoContatoProps {
  onOpenReservation: () => void;
}

export const LocalizacaoContato: React.FC<LocalizacaoContatoProps> = ({ onOpenReservation }) => {
  return (
    <section id="contato" className="py-20 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#721121] uppercase tracking-widest bg-[#721121]/10 px-3.5 py-1.5 rounded-full">
            Fácil Acesso & Contato
          </span>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#2C1810] mt-3">
            Onde Estamos & Como Falar Conosco
          </h2>
          <p className="text-[#5C3A21] text-base mt-2 font-light">
            Estamos localizados dentro do Lindóia Shopping na Zona Norte de Porto Alegre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards & Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Box */}
            <div className="p-6 rounded-2xl bg-white border-2 border-[#EAD39C] shadow-md space-y-5">
              <h3 className="font-serif-title font-bold text-xl text-[#2C1810] flex items-center gap-2">
                <Building className="w-5 h-5 text-[#721121]" />
                <span>Donna Luíza Restaurante</span>
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#5C3A21]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#721121] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#2C1810]">{RESTAURANT_INFO.location}</strong>
                    <span>{RESTAURANT_INFO.address}</span> <br />
                    <span>{RESTAURANT_INFO.city}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#721121] shrink-0" />
                  <div>
                    <strong className="block text-[#2C1810]">Telefone Fixo</strong>
                    <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="hover:underline font-bold text-[#721121]">
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
                  <div>
                    <strong className="block text-[#2C1810]">WhatsApp para Reservas</strong>
                    <a 
                      href={`https://wa.me/${RESTAURANT_INFO.whatsappRaw}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:underline font-bold text-[#25D366]"
                    >
                      {RESTAURANT_INFO.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#E1306C] shrink-0" />
                  <div>
                    <strong className="block text-[#2C1810]">Siga no Instagram</strong>
                    <a 
                      href={RESTAURANT_INFO.instagramUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:underline font-bold text-[#E1306C]"
                    >
                      {RESTAURANT_INFO.instagram}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Eye Catching Action Buttons */}
            <div className="space-y-3">
              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappRaw}?text=Ol%C3%A1!%20Gostaria%20de%20reservar%20uma%20mesa%20no%20Donna%20Lu%C3%ADza.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl font-bold text-base text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 group"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Conversar pelo WhatsApp</span>
              </a>

              {/* Instagram Button */}
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl font-bold text-base text-white bg-[#E1306C] hover:bg-[#C1255B] shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
              >
                <Instagram className="w-5 h-5" />
                <span>Ver Fotos no Instagram</span>
              </a>

              {/* Como Chegar (Google Maps Route) */}
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl font-bold text-base text-[#2C1810] bg-white border-2 border-[#C5A059] hover:bg-[#F5EFEB] shadow-md transition-all flex items-center justify-center gap-3"
              >
                <Navigation className="w-5 h-5 text-[#721121]" />
                <span>Como Chegar no GPS (Google Maps)</span>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>
            </div>

          </div>

          {/* Right Column: Embedded Google Maps Frame */}
          <div className="lg:col-span-7">
            <div className="w-full h-full min-h-[380px] sm:min-h-[460px] rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative bg-gray-100">
              <iframe
                title="Localização do Donna Luíza no Lindóia Shopping"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.518882946953!2d-51.1578338234857!3d-30.00769397494056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951977759adbd10f%3A0x868c741496a77d1d!2sLindoia%20Shopping!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] sm:min-h-[460px]"
              />

              {/* Map Floating Location Pin Tag */}
              <div className="absolute top-4 left-4 bg-[#721121] text-white px-4 py-2 rounded-xl text-xs font-bold border border-[#C5A059]/40 shadow-lg flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F3E5AB]" />
                <span>Lindóia Shopping • 2º Piso (Loja 221)</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
