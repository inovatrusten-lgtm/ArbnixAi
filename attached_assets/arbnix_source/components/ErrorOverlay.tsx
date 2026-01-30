
import React from 'react';
import { AlertCircle, XCircle, ShieldAlert, ArrowLeft } from 'lucide-react';

interface ErrorOverlayProps {
  title: string;
  message: string;
  onClose: () => void;
}

export const ErrorOverlay: React.FC<ErrorOverlayProps> = ({ title, message, onClose }) => {
  return (
    <div className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#0b0e14] overflow-hidden animate-in fade-in duration-500">
      {/* Background Red Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px] animate-pulse"></div>
      
      <div className="relative z-10 w-full max-w-xl px-8 flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
        {/* Warning Icon */}
        <div className="mb-10 relative">
          <div className="absolute -inset-8 bg-red-500/10 rounded-full blur-2xl"></div>
          <div className="w-28 h-28 bg-[#1a1111] border border-red-500/20 rounded-[2.5rem] flex items-center justify-center shadow-2xl relative transform -rotate-6">
            <XCircle className="text-red-500" size={64} />
          </div>
        </div>

        {/* Text Content */}
        <h2 className="text-4xl font-black tracking-tighter mb-6 text-white drop-shadow-lg uppercase">
          {title}
        </h2>
        
        <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-12 max-w-md mx-auto font-medium">
          {message}
        </p>

        {/* Action Button */}
        <div className="w-full max-w-xs">
          <button 
            onClick={onClose}
            className="w-full bg-red-600 hover:bg-red-700 py-5 rounded-2xl font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white shadow-2xl shadow-red-900/40 flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            <ArrowLeft size={20} /> Return & Fix
          </button>
          
          <p className="mt-8 text-[10px] text-gray-700 font-black uppercase tracking-[0.3em]">
            System Protection Protocol Active
          </p>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-10 left-0 right-0 text-center opacity-10">
         <span className="text-xl font-black tracking-tighter text-white">ArbNiX SECURE</span>
      </div>
    </div>
  );
};
