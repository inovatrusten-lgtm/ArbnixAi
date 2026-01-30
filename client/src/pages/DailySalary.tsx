import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { Menu, Plus, Bell, Download, DollarSign, Loader2, Calendar, TrendingUp } from 'lucide-react';
import { DepositModal } from '@/components/DepositModal';

export default function DailySalary() {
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

  const salaryHistory: any[] = [];

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />

      <div className="flex-1 flex flex-col md:ml-[280px]">
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 text-white md:hidden" data-testid="button-menu">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">Daily Salary</h1>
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
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                    <TrendingUp size={20} />
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Today's Profit</p>
                </div>
                <p className="text-3xl font-black text-emerald-500">${Number(user?.todayProfit || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              </div>

              <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                    <Calendar size={20} />
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">This Month</p>
                </div>
                <p className="text-3xl font-black">$0.00</p>
              </div>
            </div>

            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                  <DollarSign size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Salary History</h2>
                  <p className="text-xs text-gray-500">Your daily earnings record</p>
                </div>
              </div>

              {salaryHistory.length === 0 ? (
                <div className="text-center py-16 opacity-40">
                  <DollarSign size={48} className="mx-auto mb-4" />
                  <p className="text-sm font-bold uppercase tracking-widest">No Salary Records</p>
                  <p className="text-xs text-gray-500 mt-2">Start trading to earn daily profits</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {salaryHistory.map((entry, i) => (
                    <div key={i} className="bg-[#0b0e14] border border-[#1e242c] rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm">{entry.date}</p>
                        <p className="text-xs text-gray-500">{entry.trades} trades</p>
                      </div>
                      <p className="font-bold text-emerald-500">${entry.amount}</p>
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
