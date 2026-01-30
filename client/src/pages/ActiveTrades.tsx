import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { Menu, Plus, Bell, Download, BarChart2, Loader2, TrendingUp, TrendingDown } from 'lucide-react';
import { DepositModal } from '@/components/DepositModal';

export default function ActiveTrades() {
  const { data: user, isLoading } = useUserProfile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#00a3ff] animate-spin" />
      </div>
    );
  }

  const trades = [
    { id: 1, pair: 'BTC/USDT', type: 'Long', amount: '$500.00', profit: '+$12.50', status: 'Active', time: '2h 15m' },
    { id: 2, pair: 'ETH/USDT', type: 'Short', amount: '$300.00', profit: '-$5.20', status: 'Active', time: '1h 30m' },
    { id: 3, pair: 'SOL/USDT', type: 'Long', amount: '$200.00', profit: '+$8.00', status: 'Active', time: '45m' },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />

      <div className="flex-1 flex flex-col md:ml-[280px]">
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 text-white md:hidden" data-testid="button-menu">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">Active Trades</h1>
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
            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                  <BarChart2 size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Current Positions</h2>
                  <p className="text-xs text-gray-500">{user?.activeTrades || 0} active trades</p>
                </div>
              </div>

              {(user?.activeTrades || 0) === 0 ? (
                <div className="text-center py-16 opacity-40">
                  <BarChart2 size={48} className="mx-auto mb-4" />
                  <p className="text-sm font-bold uppercase tracking-widest">No Active Trades</p>
                  <p className="text-xs text-gray-500 mt-2">Start a new arbitrage cycle to begin trading</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {trades.slice(0, user?.activeTrades || 0).map((trade) => (
                    <div key={trade.id} className="bg-[#0b0e14] border border-[#1e242c] rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${trade.type === 'Long' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                          {trade.type === 'Long' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{trade.pair}</p>
                          <p className="text-xs text-gray-500">{trade.type} · {trade.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">{trade.amount}</p>
                        <p className={`text-xs font-bold ${trade.profit.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>{trade.profit}</p>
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
