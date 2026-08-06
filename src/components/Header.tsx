import React, { useState } from 'react';
import { RESTAURANT_INFO, RESTAURANT_IMAGES } from '../data/restaurantData';
import { MessageCircle, Menu as MenuIcon, X, CalendarCheck, Utensils } from 'lucide-react';

interface HeaderProps {
  onOpenReservation: () => void;
  onOpenCardapio: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenReservation, onOpenCardapio }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Rodízio de Pizzas', href: '#rodizio' },
    { label: 'Buffet de Almoço', href: '#buffet' },
    { label: 'Sobremesas', href: '#sobremesas' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Contato & Local', href: '#contato' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF7F2] border-b-2 border-[#C5A059]/40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 sm:py-3">
          
          {/* Left: 3 Lines Hamburger Menu Button ("3 barrinhas") */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-[#2C1810] hover:text-[#721121] hover:bg-[#F5EFEB] rounded-xl border border-[#C5A059]/40 transition-colors focus:outline-none flex items-center gap-2"
              aria-label="Abrir menu de navegação"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#721121]" /> : <MenuIcon className="w-6 h-6 text-[#721121]" />}
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-[#721121]">
                Menu
              </span>
            </button>

            {/* Desktop Quick Nav Links */}
            <nav className="hidden xl:flex items-center space-x-1 ml-4">
              {navLinks.slice(0, 5).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-2.5 py-1 text-xs font-medium text-[#4A2E1B] hover:text-[#721121] hover:bg-[#F5EFEB] rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Official Donna Luíza Brand Logo (Accompanies Scroll) */}
          <a href="#inicio" className="flex items-center justify-center group py-1">
            <div className="p-1 rounded-xl bg-white shadow-sm border border-[#C5A059]/50 group-hover:border-[#721121] transition-all duration-300">
              <img
                src={RESTAURANT_IMAGES.logo}
                alt={RESTAURANT_INFO.name}
                className="h-12 sm:h-16 object-contain rounded"
              />
            </div>
          </a>

          {/* Right: Solid Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCardapio}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#721121] bg-[#721121]/10 hover:bg-[#721121]/20 border border-[#721121]/30 rounded-xl transition-colors"
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Cardápio</span>
            </button>

            <button
              onClick={onOpenReservation}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#721121] hover:bg-[#5C0A17] rounded-xl shadow-sm transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-[#F3E5AB]" />
              <span className="hidden sm:inline">Reservar Mesa</span>
              <span className="sm:hidden">Reservar</span>
            </button>
          </div>

        </div>
      </div>

      {/* Dropdown Menu when clicking the 3-lines menu icon */}
      {mobileMenuOpen && (
        <div className="bg-[#FAF7F2] border-t border-[#C5A059]/30 px-4 pt-3 pb-6 shadow-2xl animate-fadeIn max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#4A2E1B] hover:bg-[#721121] hover:text-white transition-colors border border-[#EAD39C]/40 bg-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#C5A059]/30 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCardapio();
              }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#721121] bg-white rounded-xl border border-[#721121]"
            >
              <Utensils className="w-4 h-4" />
              <span>Ver Cardápio Completo</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] rounded-xl shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current text-white" />
              <span>Fazer Reserva no WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
