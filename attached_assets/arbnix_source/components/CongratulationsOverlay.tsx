
import React from 'react';
import { CheckCircle2, PartyPopper, Wallet2, ArrowRight } from 'lucide-react';

interface CongratulationsOverlayProps {
  type: 'signup' | 'login' | 'deposit';
  onClose: () => void;
}

export const CongratulationsOverlay: React.FC<CongratulationsOverlayProps> = ({ type, onClose }) => {
  const content = {
    signup: {
      icon: <PartyPopper className="text-emerald-500" size={64} />,
      title: "Welcome to ArbNiX!",
      message: "Your trading account has been successfully created. You're now ready to explore the power of AI-driven arbitrage across global exchanges.",
      button: "Start Trading Now"
    },
    login: {
      icon: <CheckCircle2 className="text-[#00a3ff]" size={64} />,
      title: "Authentication Successful",
      message: "Welcome back! Your secure session is ready. Your dashboard is synchronized with real-time exchange data.",
      button: "Enter Dashboard"
    },
    deposit: {
      icon: <Wallet2 className="text-emerald-400" size={64} />,
      title: "Deposit Registered",
      message: "Congratulations! Your deposit request has been registered in our system. Funds will reflect in your balance after blockchain validation.",
      button: "Return to Wallet"
    }
  }[type];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0e14] overflow-hidden animate-in fade-in duration-700">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00a3ff]/10 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse-slow"></div>
      
      <div className="relative z-10 w-full max-w-xl px-8 flex flex-col items-center text-center animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        {/* Animated Icon Container */}
        <div className="mb-10 relative">
          <div className="absolute -inset-8 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
          <div className="w-28 h-28 bg-[#161b22] border border-white/5 rounded-[2.5rem] flex items-center justify-center shadow-2xl relative transform rotate-12 hover:rotate-0 transition-transform duration-500">
            {content.icon}
          </div>
        </div>

        {/* Text Content */}
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 text-white drop-shadow-lg">
          {content.title}
        </h2>
        
        <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-12 max-w-md mx-auto font-medium opacity-80">
          {content.message}
        </p>

        {/* Full-width Call to Action */}
        <div className="w-full max-w-xs">
          <button 
            onClick={onClose}
            className="w-full bg-[#00a3ff] hover:bg-[#00b0ff] py-5 rounded-2xl font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white shadow-2xl shadow-[#00a3ff]/40 flex items-center justify-center gap-3 group transition-all active:scale-95"
          >
            {content.button}
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
          
          <p className="mt-8 text-[10px] text-gray-700 font-black uppercase tracking-[0.3em] animate-pulse">
            ArbNiX AI Cluster Connected
          </p>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-10 left-0 right-0 text-center opacity-20">
         <span className="text-xl font-black tracking-tighter text-white">ArbNiX</span>
      </div>
    </div>
  );
};
