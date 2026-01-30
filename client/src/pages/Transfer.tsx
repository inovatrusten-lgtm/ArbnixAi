import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { Menu, Plus, Bell, Download, Repeat, Loader2, Send, Users } from 'lucide-react';
import { DepositModal } from '@/components/DepositModal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Transfer() {
  const { data: user, isLoading } = useUserProfile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [recipientId, setRecipientId] = useState('');
  const [amount, setAmount] = useState('');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#00a3ff] animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />

      <div className="flex-1 flex flex-col md:ml-[280px]">
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 text-white md:hidden" data-testid="button-menu">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">Transfer</h1>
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
          <div className="max-w-lg mx-auto space-y-6">
            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                  <Repeat size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Internal Transfer</h2>
                  <p className="text-xs text-gray-500">Send funds to another ArbniX user</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Recipient ID</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <Input
                      type="text"
                      placeholder="Enter user ID or referral code"
                      value={recipientId}
                      onChange={(e) => setRecipientId(e.target.value)}
                      className="bg-[#0b0e14] border-[#1e242c] pl-12 py-6 rounded-xl text-white placeholder:text-gray-600"
                      data-testid="input-recipient"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Amount (USDT)</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="bg-[#0b0e14] border-[#1e242c] py-6 rounded-xl text-white placeholder:text-gray-600 text-xl font-bold"
                    data-testid="input-amount"
                  />
                  <p className="text-xs text-gray-500 mt-2">Available: ${Number(user?.availableBalance || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </div>

                <Button className="w-full bg-[#00a3ff] hover:bg-[#0090e0] py-6 rounded-xl font-bold uppercase tracking-widest text-xs" disabled={!recipientId || !amount} data-testid="button-send">
                  <Send size={18} className="mr-2" /> Send Transfer
                </Button>
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
              <p className="text-xs text-amber-500/80">Internal transfers are instant and free. Make sure to verify the recipient's ID before sending.</p>
            </div>
          </div>
        </main>
      </div>

      {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </div>
  );
}
