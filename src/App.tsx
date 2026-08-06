import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Sobre } from './components/Sobre';
import { Destaques } from './components/Destaques';
import { RodizioPizzas } from './components/RodizioPizzas';
import { BuffetAlmoco } from './components/BuffetAlmoco';
import { Sobremesas } from './components/Sobremesas';
import { Galeria } from './components/Galeria';
import { Diferenciais } from './components/Diferenciais';
import { Avaliacoes } from './components/Avaliacoes';
import { Horarios } from './components/Horarios';
import { LocalizacaoContato } from './components/LocalizacaoContato';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CardapioModal } from './components/CardapioModal';
import { ReservaModal } from './components/ReservaModal';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isCardapioOpen, setIsCardapioOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    src: '',
    title: '',
    caption: '',
  });

  const handleOpenImage = (src: string, title: string, caption: string) => {
    setLightboxState({
      isOpen: true,
      src,
      title,
      caption,
    });
  };

  const handleCloseImage = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1810] flex flex-col selection:bg-[#721121] selection:text-[#F3E5AB]">
      {/* Header with Centered Top Logo as mandated */}
      <Header
        onOpenReservation={() => setIsReservationOpen(true)}
        onOpenCardapio={() => setIsCardapioOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="flex-1">
        <Hero
          onOpenReservation={() => setIsReservationOpen(true)}
          onOpenCardapio={() => setIsCardapioOpen(true)}
        />

        <Sobre onOpenImage={handleOpenImage} />

        <Destaques />

        <RodizioPizzas
          onOpenReservation={() => setIsReservationOpen(true)}
          onOpenCardapio={() => setIsCardapioOpen(true)}
          onOpenImage={handleOpenImage}
        />

        <BuffetAlmoco
          onOpenReservation={() => setIsReservationOpen(true)}
          onOpenCardapio={() => setIsCardapioOpen(true)}
          onOpenImage={handleOpenImage}
        />

        <Sobremesas
          onOpenImage={handleOpenImage}
          onOpenCardapio={() => setIsCardapioOpen(true)}
        />

        <Galeria onOpenImage={handleOpenImage} />

        <Diferenciais />

        <Avaliacoes />

        <Horarios onOpenReservation={() => setIsReservationOpen(true)} />

        <LocalizacaoContato onOpenReservation={() => setIsReservationOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Interactive Modals */}
      <CardapioModal
        isOpen={isCardapioOpen}
        onClose={() => setIsCardapioOpen(false)}
        onOpenReservation={() => {
          setIsCardapioOpen(false);
          setIsReservationOpen(true);
        }}
      />

      <ReservaModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <LightboxModal
        isOpen={lightboxState.isOpen}
        src={lightboxState.src}
        title={lightboxState.title}
        caption={lightboxState.caption}
        onClose={handleCloseImage}
      />
    </div>
  );
}
