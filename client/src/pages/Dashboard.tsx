import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { DepositModal } from '@/components/DepositModal';
import { useUserProfile } from '@/hooks/use-user-data';
import { useAuth } from '@/hooks/use-auth';
import { 
  Menu, Plus, Bell, Download, Wallet2, Wallet, 
  TrendingUp, BarChart2, Users, ArrowUpRight, Clock, Loader2 
} from 'lucide-react';

export default function Dashboard() {
  const { data: user, isLoading } = useUserProfile();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [dashboardTab, setDashboardTab] = useState<'Overview' | 'Reports'>('Overview');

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

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-[280px]">
        {/* Header */}
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 bg-transparent text-white md:hidden hover:bg-white/5 rounded-lg transition-colors">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={() => setShowDeposit(true)} className="w-10 h-10 bg-[#00a3ff] rounded-xl flex items-center justify-center shadow-lg shadow-[#00a3ff]/20 hover:scale-105 transition-all text-white">
              <Plus size={20} />
            </button>
            <button className="w-10 h-10 bg-[#1c222d] border border-[#1e242c] rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all">
              <Download size={18} />
            </button>
            <button className="w-10 h-10 bg-[#1c222d] border border-[#1e242c] rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all relative">
              <Bell size={20} />
              {user?.systemBanner && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#1c222d]"></span>}
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto pb-32">
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* System Banner */}
            {user?.systemBanner && (
               <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl flex gap-3 items-start">
                  <Bell className="text-amber-500 shrink-0 mt-0.5" size={16} />
                  <p className="text-sm text-amber-500/90 font-medium">{user.systemBanner}</p>
               </div>
            )}

            {/* Overview/Reports Tabs */}
            <div className="flex bg-[#1c222d] p-1.5 rounded-xl max-w-lg mx-auto md:mx-0">
              <button 
                onClick={() => setDashboardTab('Overview')}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${dashboardTab === 'Overview' ? 'bg-[#11161d] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setDashboardTab('Reports')}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${dashboardTab === 'Reports' ? 'bg-[#11161d] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <Clock size={16} /> Reports
              </button>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">
              {/* Main Balance Card */}
              <div className="bg-[#11161d] border border-[#1e242c] rounded-3xl p-8 relative overflow-hidden group">
                {/* Background Glow */}
                <div className="absolute top-[-50%] right-[-10%] w-[300px] h-[300px] bg-[#00a3ff]/5 rounded-full blur-[80px] group-hover:bg-[#00a3ff]/10 transition-all duration-500"></div>
                
                <div className="flex flex-col items-center justify-center space-y-4 relative z-10">
                  <div className="w-12 h-12 bg-transparent border border-[#00a3ff]/30 rounded-xl flex items-center justify-center text-[#00a3ff]">
                    <Wallet2 size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mb-1">Total Balance</p>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                      ${Number(user?.totalBalance || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </h2>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-8 relative z-10">
                  <button onClick={() => setShowDeposit(true)} className="bg-[#00a3ff] hover:bg-[#00b0ff] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-[#00a3ff]/10 text-white">
                    <Plus size={18} /> Deposit
                  </button>
                  <button className="bg-[#1c222d] border border-[#1e242c] hover:bg-[#252c38] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 text-white transition-all">
                    <ArrowUpRight size={18} /> Withdraw
                  </button>
                </div>
                <button className="w-full bg-[#1c222d] border border-[#1e242c] mt-4 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 text-white transition-all hover:bg-[#252c38] relative z-10">
                  <Clock size={18} /> Profit Share
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#30363d] transition-all">
                    <div className="w-10 h-10 bg-transparent border border-[#00a3ff]/20 rounded-xl flex items-center justify-center text-[#00a3ff]">
                       <Wallet size={18} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white">${Number(user?.availableBalance || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Available</p>
                    </div>
                 </div>
                 <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#30363d] transition-all">
                    <div className="w-10 h-10 bg-transparent border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
                       <TrendingUp size={18} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white">${Number(user?.todayProfit || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Today's Profit</p>
                    </div>
                 </div>
                 <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#30363d] transition-all">
                    <div className="w-10 h-10 bg-transparent border border-[#00a3ff]/20 rounded-xl flex items-center justify-center text-[#00a3ff]">
                       <BarChart2 size={18} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white">{user?.activeTrades || 0}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Active Trades</p>
                    </div>
                 </div>
                 <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#30363d] transition-all">
                    <div className="w-10 h-10 bg-transparent border border-[#00a3ff]/20 rounded-xl flex items-center justify-center text-[#00a3ff]">
                       <Users size={18} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white">{user?.totalPartners || 0}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Partners</p>
                    </div>
                 </div>
              </div>

              {/* Start New Cycle Section */}
              <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-8 relative overflow-hidden">
                 <div className="relative z-10">
                   <h3 className="text-xl font-bold mb-2 text-white">Start New Arbitrage Cycle</h3>
                   <p className="text-sm text-gray-500 mb-6">Lock your funds for 24 hours and earn daily returns</p>
                   <button className="w-full bg-[#1c222d] border border-[#1e242c] py-4 rounded-xl font-bold text-sm text-white hover:bg-[#252c38] transition-all">Start Cycle</button>
                 </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </div>
  );
}
