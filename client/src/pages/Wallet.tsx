import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { Menu, Plus, Bell, Download, Wallet as WalletIcon, Loader2, ArrowUpRight, ArrowDownLeft, Copy, Check } from 'lucide-react';
import { DepositModal } from '@/components/DepositModal';

export default function Wallet() {
  const { data: user, isLoading } = useUserProfile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#00a3ff] animate-spin" />
      </div>
    );
  }

  const handleCopyReferral = () => {
    const referralLink = `${window.location.origin}?ref=${user?.referralCode}`;
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />

      <div className="flex-1 flex flex-col md:ml-[280px]">
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 text-white md:hidden" data-testid="button-menu">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">Wallet</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={() => setShowDeposit(true)} className="w-10 h-10 bg-[#00a3ff] rounded-xl flex items-center justify-center shadow-lg shadow-[#00a3ff]/20" data-testid="button-deposit">
              <Plus size={20} />
            </button>
            <button className="w-10 h-10 bg-[#1c222d] border border-[#1e242c] rounded-xl flex items-center justify-center text-gray-400">
              <Download size={18} />
            </button>
            <button className="w-10 h-10 bg-[#1c222d] border border-[#1e242c] rounded-xl flex items-center justify-center text-gray-400">
              <Bell size={20} />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto pb-32">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                    <WalletIcon size={20} />
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Total Balance</p>
                </div>
                <p className="text-3xl font-black">${Number(user?.totalBalance || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              </div>

              <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                    <ArrowUpRight size={20} />
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Available</p>
                </div>
                <p className="text-3xl font-black">${Number(user?.availableBalance || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setShowDeposit(true)} className="bg-[#00a3ff] hover:bg-[#00b0ff] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all" data-testid="button-deposit-wallet">
                <ArrowDownLeft size={18} /> Deposit
              </button>
              <button className="bg-[#1c222d] border border-[#1e242c] hover:bg-[#252c38] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all" data-testid="button-withdraw">
                <ArrowUpRight size={18} /> Withdraw
              </button>
            </div>

            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">Your Referral Link</h3>
              <div className="flex gap-2">
                <div className="flex-1 bg-[#0b0e14] border border-[#1e242c] rounded-xl px-4 py-3 text-sm font-mono text-gray-400 truncate">
                  {window.location.origin}?ref={user?.referralCode || '---'}
                </div>
                <button
                  onClick={handleCopyReferral}
                  className="bg-[#00a3ff] hover:bg-[#0090e0] px-4 rounded-xl flex items-center justify-center transition-all"
                  data-testid="button-copy-referral"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3">Share this link to earn commission on referrals</p>
            </div>
          </div>
        </main>
      </div>

      {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </div>
  );
}
