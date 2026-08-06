import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { X, Calendar, Clock, Users, MessageCircle, Sparkles, User, Phone, Check } from 'lucide-react';

interface ReservaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservaModal: React.FC<ReservaModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    shift: 'rodizio', // 'rodizio' | 'almoco'
    date: new Date().toISOString().split('T')[0],
    time: '19:30',
    guests: '2',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const shiftLabel = formData.shift === 'rodizio' ? 'Rodízio de Pizzas (Jantar)' : 'Buffet de Almoço';
    
    const textMessage = `Olá! Gostaria de solicitar uma reserva no *Donna Luíza Restaurante*:
- *Nome*: ${formData.name}
- *Serviço*: ${shiftLabel}
- *Data*: ${formData.date.split('-').reverse().join('/')}
- *Horário*: ${formData.time}
- *Número de Pessoas*: ${formData.guests} pessoa(s)
${formData.notes ? `- *Observações*: ${formData.notes}` : ''}`;

    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsappRaw}?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FAF7F2] w-full max-w-lg rounded-3xl shadow-2xl border-2 border-[#C5A059] flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-[#721121] p-6 text-white flex items-center justify-between border-b border-[#C5A059]/40">
          <div>
            <span className="text-xs text-[#F3E5AB] uppercase font-bold tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
              Reserva de Mesa
            </span>
            <h3 className="font-serif-title font-bold text-2xl text-white mt-1">
              Reservar pelo WhatsApp
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 transition-colors text-white focus:outline-none"
            aria-label="Fechar formulário"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Shift Selection */}
          <div>
            <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1.5">
              Tipo de Refeição
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, shift: 'rodizio', time: '19:30' })}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  formData.shift === 'rodizio'
                    ? 'bg-[#721121] text-[#F3E5AB] border-[#721121] shadow-sm'
                    : 'bg-white text-[#4A2E1B] border-[#EAD39C]'
                }`}
              >
                <span>🍕 Rodízio de Pizzas</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, shift: 'almoco', time: '12:30' })}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  formData.shift === 'almoco'
                    ? 'bg-[#721121] text-[#F3E5AB] border-[#721121] shadow-sm'
                    : 'bg-white text-[#4A2E1B] border-[#EAD39C]'
                }`}
              >
                <span>🥗 Buffet de Almoço</span>
              </button>
            </div>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1">
                Seu Nome Completo
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Ex: Maria Silva"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1">
                Número de Celular / WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  placeholder="(51) 99999-9999"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
                />
              </div>
            </div>
          </div>

          {/* Date, Time, Guests */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1">
                Data
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full p-2 text-xs rounded-xl bg-white border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1">
                Horário
              </label>
              <select
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-2 text-xs rounded-xl bg-white border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
              >
                {formData.shift === 'almoco' ? (
                  <>
                    <option value="11:30">11:30</option>
                    <option value="12:00">12:00</option>
                    <option value="12:30">12:30</option>
                    <option value="13:00">13:00</option>
                    <option value="13:30">13:30</option>
                    <option value="14:00">14:00</option>
                  </>
                ) : (
                  <>
                    <option value="18:30">18:30</option>
                    <option value="19:00">19:00</option>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                    <option value="21:00">21:00</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1">
                Pessoas
              </label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="w-full p-2 text-xs rounded-xl bg-white border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
              >
                {[1,2,3,4,5,6,7,8,9,10,12,15,20].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'pessoa' : 'pessoas'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Special Notes */}
          <div>
            <label className="block text-xs font-bold text-[#4A2E1B] uppercase mb-1">
              Observações / Comemoração (Opcional)
            </label>
            <input
              type="text"
              placeholder="Ex: Aniversário, mesa perto da janela, etc."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full p-2 text-xs rounded-xl bg-white border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Enviar Pedido de Reserva no WhatsApp</span>
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-2">
              Você será redirecionado para o WhatsApp oficial do Donna Luíza.
            </p>
          </div>

        </form>

      </div>
    </div>
  );
};
