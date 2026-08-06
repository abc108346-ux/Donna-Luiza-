import React, { useState } from 'react';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { X, Search, Utensils, Pizza, IceCream, Salad, MessageCircle, Sparkles } from 'lucide-react';

interface CardapioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const CardapioModal: React.FC<CardapioModalProps> = ({
  isOpen,
  onClose,
  onOpenReservation,
}) => {
  const [activeTab, setActiveTab] = useState<'todas' | 'salgada' | 'doce' | 'especial' | 'buffet'>('todas');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesTab = activeTab === 'todas' || item.category === activeTab;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FAF7F2] w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl border-2 border-[#C5A059] flex flex-col overflow-hidden relative">
        
        {/* Modal Header */}
        <div className="bg-[#721121] p-6 text-white flex items-center justify-between border-b border-[#C5A059]/40 shrink-0">
          <div>
            <span className="text-xs text-[#F3E5AB] uppercase font-bold tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
              Cardápio Completo
            </span>
            <h3 className="font-serif-title font-bold text-2xl text-white mt-1">
              Seleção do Rodízio & Buffet
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 transition-colors text-white focus:outline-none"
            aria-label="Fechar cardápio"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filter Controls & Search */}
        <div className="p-4 bg-white border-b border-[#EAD39C]/40 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          {/* Tab buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {[
              { id: 'todas', label: 'Todos os Sabores' },
              { id: 'salgada', label: 'Pizzas Salgadas' },
              { id: 'especial', label: 'Especiais' },
              { id: 'doce', label: 'Pizzas Doces' },
              { id: 'buffet', label: 'Opções Buffet' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#721121] text-[#F3E5AB] shadow-sm'
                    : 'bg-[#FAF7F2] text-[#4A2E1B] hover:bg-[#F5EFEB] border border-[#EAD39C]/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar sabor ou ingrediente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#EAD39C] focus:outline-none focus:border-[#721121]"
            />
          </div>
        </div>

        {/* Scrollable Menu Items Container */}
        <div className="p-6 overflow-y-auto space-y-4 grow">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-[#5C3A21]">
              <p className="font-semibold text-lg">Nenhum sabor encontrado para essa busca.</p>
              <p className="text-xs text-gray-500 mt-1">Tente buscar por outro ingrediente ou selecionar todas as categorias.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white border border-[#EAD39C]/60 shadow-xs hover:border-[#721121] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="font-serif-title font-bold text-base text-[#2C1810]">
                        {item.name}
                      </h4>
                      {item.isPopular && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[#721121] text-[#F3E5AB] px-2 py-0.5 rounded-full">
                          Mais Pedida
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#5C3A21] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                    <span className="capitalize font-medium text-[#721121]/80">
                      {item.category === 'doce' ? '🍦 Pizza Doce' : item.category === 'buffet' ? '🥗 Buffet' : '🍕 Pizza Salgada'}
                    </span>
                    <span className="text-green-700 font-semibold">
                      {item.category === 'buffet' ? 'Incluído no Buffet' : 'Incluído no Rodízio'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-[#EAD39C]/40 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#5C3A21] text-center sm:text-left">
            💡 Mais de 35 sabores servidos rodando na mesa + sorvete à vontade!
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenReservation();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-[#721121] hover:bg-[#5C0A17] transition-all flex items-center justify-center gap-2 shadow"
          >
            <MessageCircle className="w-4 h-4 text-[#F3E5AB]" />
            <span>Reservar Agora pelo WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};
