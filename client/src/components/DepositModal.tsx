import { useState, useEffect } from 'react';
import { X, Copy, Check, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DEPOSIT_ADDRESSES = [
  {
    network: 'USDT (TRC20)',
    shortName: 'TRC20',
    address: 'TF9tmxjzyQT5iqjW9NgchfPahvZ83wFNow',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=TF9tmxjzyQT5iqjW9NgchfPahvZ83wFNow'
  },
  {
    network: 'USDT (BEP20)',
    shortName: 'BEP20',
    address: '0x53a6771702fac00CE5AF015336867366b30728E1',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=0x53a6771702fac00CE5AF015336867366b30728E1'
  }
];

interface DepositModalProps {
  onClose: () => void;
}

export function DepositModal({ onClose }: DepositModalProps) {
  const [selectedNetwork, setSelectedNetwork] = useState(DEPOSIT_ADDRESSES[1]); // Default BEP20
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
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

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(selectedNetwork.address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const handleCopyAmount = () => {
    navigator.clipboard.writeText('34.67 USDT.BEP20');
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  if (showCongrats) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-300 p-4">
        <div className="w-full max-w-sm bg-[#161b22] border border-[#30363d] rounded-[2rem] p-8 text-center animate-in slide-in-from-bottom duration-400">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Deposit Pending</h2>
          <p className="text-gray-400 mb-8">Your transfer has been flagged for verification. It will appear in your wallet shortly after network confirmation.</p>
          <Button onClick={onClose} className="w-full bg-[#00a3ff] hover:bg-[#0090e0] text-white py-6 rounded-2xl font-bold uppercase tracking-widest text-xs" data-testid="button-return-dashboard">
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-300 p-4 overflow-y-auto">
      <div className="w-full max-w-md bg-[#0b0e14] rounded-2xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-400 my-4">
        <div className="p-6 border-b border-[#1e242c] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-white">Deposit USDT</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400" data-testid="button-close-deposit">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="text-center text-gray-400 text-sm">
            Send USDT.{selectedNetwork.shortName} to the address below - auto-settles on confirmation
          </div>

          <div className="text-center">
            <p className="text-amber-400 font-medium mb-2">
              Please make this payment within 10 minutes, otherwise your payment may get stuck.
            </p>
            <p className="text-gray-500 text-sm">
              If it takes more than 10 minutes, please generate a new payment address again.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="bg-white p-4 rounded-2xl">
              <img src={selectedNetwork.qrCode} alt="Deposit QR" className="w-48 h-48" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm">
            <Clock size={16} className="text-[#00a3ff]" />
            <span className="text-[#00a3ff] font-bold">Expires in {formatTime(timeLeft)}</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                Payment Address ({selectedNetwork.shortName === 'BEP20' ? 'BNB Chain' : 'Tron'})
              </label>
              <div className="flex gap-2">
                <div className="flex-1 bg-[#11161d] border border-[#1e242c] rounded-xl px-4 py-3 text-sm font-mono text-gray-300 break-all">
                  {selectedNetwork.address}
                </div>
                <button 
                  onClick={handleCopyAddress}
                  className="bg-[#1c222d] border border-[#1e242c] p-3 rounded-xl transition-all hover:bg-[#252c38] text-white shrink-0"
                  data-testid="button-copy-address"
                >
                  {copiedAddress ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                Amount to Send
              </label>
              <div className="flex gap-2">
                <div className="flex-1 bg-[#11161d] border border-[#1e242c] rounded-xl px-4 py-3 text-sm font-mono text-gray-300">
                  34.67 USDT . {selectedNetwork.shortName}
                </div>
                <button 
                  onClick={handleCopyAmount}
                  className="bg-[#1c222d] border border-[#1e242c] p-3 rounded-xl transition-all hover:bg-[#252c38] text-white shrink-0"
                  data-testid="button-copy-amount"
                >
                  {copiedAmount ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            {DEPOSIT_ADDRESSES.map((net) => (
              <button
                key={net.network}
                onClick={() => setSelectedNetwork(net)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all ${
                  selectedNetwork.network === net.network 
                    ? 'bg-[#00a3ff] border-[#00a3ff] text-white shadow-lg shadow-[#00a3ff]/20' 
                    : 'bg-[#11161d] border-[#1e242c] text-gray-500 hover:border-gray-600'
                }`}
                data-testid={`button-network-${net.shortName.toLowerCase()}`}
              >
                {net.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#11161d] border-t border-[#1e242c]">
          <button 
            onClick={() => setShowCongrats(true)}
            className="w-full bg-[#00a3ff] hover:bg-[#0090e0] text-white font-bold py-4 rounded-xl transition-all uppercase text-xs tracking-widest"
            data-testid="button-confirm-transfer"
          >
            I have transferred funds
          </button>
        </div>
      </div>
    </div>
  );
}
