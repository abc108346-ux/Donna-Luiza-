import React from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  src: string;
  title: string;
  caption: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  src,
  title,
  caption,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full max-h-[90vh] bg-[#2C1810] rounded-3xl overflow-hidden border-2 border-[#C5A059] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#721121] transition-colors border border-white/20"
          aria-label="Fechar visualização"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image Display */}
        <div className="relative flex-1 bg-black flex items-center justify-center p-2 min-h-[300px] sm:min-h-[450px]">
          <img
            src={src}
            alt={title}
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl"
          />
        </div>

        {/* Caption Banner */}
        <div className="p-6 bg-[#3D2314] text-white border-t border-[#C5A059]/40">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#F3E5AB]">
            Donna Luíza • Foto Real
          </span>
          <h3 className="font-serif-title font-bold text-xl text-[#F3E5AB] mt-0.5">
            {title}
          </h3>
          {caption && (
            <p className="text-xs sm:text-sm text-gray-300 mt-1 font-light">
              {caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
