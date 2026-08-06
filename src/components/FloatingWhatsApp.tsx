import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { X, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMsg = "Ol%C3%A1!%20Gostaria%20de%20fazer%20uma%20reserva%20no%20Donna%20Lu%C3%ADza%20Restaurante.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border-2 border-[#25D366] overflow-hidden animate-fadeIn">
          {/* Popup Header */}
          <div className="bg-[#25D366] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white text-[#25D366] flex items-center justify-center font-bold">
                {/* @ts-ignore */}
                <FaWhatsapp className="w-6 h-6 text-[#25D366]" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Donna Luíza WhatsApp</h4>
                <span className="text-[10px] text-green-100 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-300 animate-ping inline-block" />
                  Atendimento Online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 transition-colors text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Popup Message Body */}
          <div className="p-4 bg-[#FAF7F2] text-xs text-[#4A2E1B] space-y-3">
            <div className="bg-white p-3 rounded-xl shadow-xs border border-gray-100">
              <p className="font-semibold text-[#721121]">Olá! Seja bem-vindo(a)! 👋</p>
              <p className="mt-1 text-gray-600">
                Gostaria de reservar uma mesa para o <strong>rodízio de pizzas</strong> ou tirar dúvidas sobre o <strong>buffet de almoço</strong>?
              </p>
            </div>

            <a
              href={`https://wa.me/${RESTAURANT_INFO.whatsappRaw}?text=${defaultMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow transition-all flex items-center justify-center gap-2 group"
            >
              {/* @ts-ignore */}
              <FaWhatsapp className="w-4 h-4 text-white" />
              <span>Iniciar Conversa no WhatsApp</span>
              <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Circle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#1EBE5D] transition-all transform hover:scale-110 active:scale-95 focus:outline-none flex items-center justify-center"
        aria-label="Atendimento pelo WhatsApp"
      >
        {/* @ts-ignore */}
        <FaWhatsapp className="w-8 h-8 text-white" />
        
        {/* Badge Dot */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white" />

        {/* Hover Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/80 text-white text-xs px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
          Reservar pelo WhatsApp
        </span>
      </button>

    </div>
  );
};
