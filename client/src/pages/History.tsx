import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { Menu, Plus, Bell, Download, Clock, Loader2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { DepositModal } from '@/components/DepositModal';

export default function History() {
  const { data: user, isLoading } = useUserProfile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [filter, setFilter] = useState<'all' | 'deposits' | 'withdrawals' | 'trades'>('all');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#00a3ff] animate-spin" />
      </div>
    );
  }

  const transactions: any[] = [];

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />

      <div className="flex-1 flex flex-col md:ml-[280px]">
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 text-white md:hidden" data-testid="button-menu">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">History</h1>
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
            <div className="flex bg-[#1c222d] p-1.5 rounded-xl overflow-x-auto">
              {['all', 'deposits', 'withdrawals', 'trades'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f as any)}
                  className={`flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-widest rounded-lg transition-all whitespace-nowrap ${filter === f ? 'bg-[#11161d] text-white' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                  <Clock size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Transaction History</h2>
                  <p className="text-xs text-gray-500">All your past transactions</p>
                </div>
              </div>

              {transactions.length === 0 ? (
                <div className="text-center py-16 opacity-40">
                  <Clock size={48} className="mx-auto mb-4" />
                  <p className="text-sm font-bold uppercase tracking-widest">No Transactions Yet</p>
                  <p className="text-xs text-gray-500 mt-2">Your transaction history will appear here</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {transactions.map((tx, i) => (
                    <div key={i} className="bg-[#0b0e14] border border-[#1e242c] rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.type === 'deposit' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                          {tx.type === 'deposit' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                        </div>
                        <div>
                          <p className="font-bold text-sm capitalize">{tx.type}</p>
                          <p className="text-xs text-gray-500">{tx.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">{tx.amount}</p>
                        <p className={`text-xs ${tx.status === 'completed' ? 'text-emerald-500' : 'text-amber-500'}`}>{tx.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </div>
  );
}
