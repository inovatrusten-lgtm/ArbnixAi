import { useState, useEffect } from 'react';
import { X, Copy, Check, Info, Clock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DEPOSIT_ADDRESSES = [
  {
    network: 'USDT (TRC20)',
    address: 'TF9tmxjzyQT5iqjW9NgchfPahvZ83wFNow',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=TF9tmxjzyQT5iqjW9NgchfPahvZ83wFNow'
  },
  {
    network: 'USDT (BEP20)',
    address: '0xB55D78b5E3333EEa2612D5748aC088B2F042A766',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=0xB55D78b5E3333EEa2612D5748aC088B2F042A766'
  }
];

interface DepositModalProps {
  onClose: () => void;
}

export function DepositModal({ onClose }: DepositModalProps) {
  const [selectedNetwork, setSelectedNetwork] = useState(DEPOSIT_ADDRESSES[0]);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800);
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (showCongrats) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-300 p-4">
        <div className="w-full max-w-sm bg-[#161b22] border border-[#30363d] rounded-[2.5rem] p-8 text-center animate-in slide-in-from-bottom duration-400">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Deposit Pending</h2>
          <p className="text-gray-400 mb-8">Your transfer has been flagged for verification. It will appear in your wallet shortly after network confirmation.</p>
          <Button onClick={onClose} className="w-full bg-[#00a3ff] hover:bg-[#0090e0] text-white py-6 rounded-2xl font-bold uppercase tracking-widest text-xs">
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-300 p-4">
      <div className="w-full max-w-md bg-[#161b22] border border-[#30363d] rounded-t-[2.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-400">
        <div className="p-6 border-b border-[#30363d] flex items-center justify-between bg-[#1c2128]">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-[#00a3ff]/20 rounded-lg flex items-center justify-center text-[#00a3ff]">
                <ShieldCheck size={20} />
             </div>
             <h2 className="text-sm font-black uppercase tracking-widest text-white">Safe Deposit</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
          {/* Network Selector */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] pl-1">Select Network</label>
            <div className="grid grid-cols-2 gap-2">
              {DEPOSIT_ADDRESSES.map((net) => (
                <button
                  key={net.network}
                  onClick={() => setSelectedNetwork(net)}
                  className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                    selectedNetwork.network === net.network 
                      ? 'bg-[#00a3ff] border-[#00a3ff] text-white shadow-lg shadow-[#00a3ff]/20' 
                      : 'bg-[#0d1117] border-[#30363d] text-gray-500 hover:border-gray-600'
                  }`}
                >
                  {net.network.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#0d1117] border border-[#30363d] rounded-[2rem] p-8 flex flex-col items-center shadow-inner relative overflow-hidden">
            <div className="relative group z-10">
              <div className="bg-white p-4 rounded-3xl shadow-2xl relative">
                {/* QR Code */}
                <img src={selectedNetwork.qrCode} alt="Deposit QR" className="w-44 h-44 mix-blend-multiply" />
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-[#00a3ff] bg-[#00a3ff]/10 px-4 py-2 rounded-full uppercase tracking-[0.15em]">
              <Clock size={14} className="animate-pulse" />
              Expires in {formatTime(timeLeft)}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2 px-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Official {selectedNetwork.network.split(' ')[1]} Address</label>
                <span className="text-[9px] text-emerald-500 font-black uppercase tracking-tighter bg-emerald-500/10 px-2 py-0.5 rounded">Verified</span>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-2xl px-5 py-4 text-[11px] font-mono break-all text-gray-300 shadow-inner flex items-center">
                  {selectedNetwork.address}
                </div>
                <button 
                  onClick={() => handleCopy(selectedNetwork.address)}
                  className="bg-[#00a3ff] hover:bg-[#0082cc] p-4 rounded-2xl transition-all active:scale-90 text-white shadow-lg shadow-[#00a3ff]/20 shrink-0"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>
          </div>

          <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-2xl flex items-start gap-4">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
               <Info className="text-red-500" size={18} />
            </div>
            <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
              Only send <span className="text-white font-black underline decoration-[#00a3ff] underline-offset-4">USDT via {selectedNetwork.network.split(' ')[1]}</span> to this specific address. Cross-chain transfers will result in loss of funds.
            </p>
          </div>
        </div>

        <div className="p-6 bg-[#0d1117] border-t border-[#30363d]">
          <button 
            onClick={() => setShowCongrats(true)}
            className="w-full bg-white/5 hover:bg-white/10 text-white font-black py-4 rounded-2xl transition-all uppercase text-[10px] tracking-[0.2em] border border-white/5"
          >
            I have transferred funds
          </button>
        </div>
      </div>
    </div>
  );
}
