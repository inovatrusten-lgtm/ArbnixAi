
import React, { useState } from 'react';
import { User } from '../types';
import { DepositModal } from './Deposit';
import { 
  Menu, X, Plus, Bell, Home, BarChart2, Clock, Wallet, 
  DollarSign, Repeat, Users, MessageSquare, Settings, 
  LogOut, ChevronRight, Zap, ArrowUpRight, TrendingUp, 
  Info, Download, Wallet2, Share2 
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onOpenAdmin: () => void;
}

type ActivePage = 'Dashboard' | 'Active Trades' | 'History' | 'Wallet' | 'Daily Salary' | 'Transfer' | 'Partners' | 'Support' | 'Settings';

export const DashboardView: React.FC<DashboardProps> = ({ user, onLogout, onOpenAdmin }) => {
  const [showDeposit, setShowDeposit] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState<ActivePage>('Dashboard');
  const [dashboardTab, setDashboardTab] = useState<'Overview' | 'Reports'>('Overview');

  const menuItems: { name: ActivePage; icon: React.ReactNode }[] = [
    { name: 'Dashboard', icon: <Home size={20} /> },
    { name: 'Active Trades', icon: <BarChart2 size={20} /> },
    { name: 'History', icon: <Clock size={20} /> },
    { name: 'Wallet', icon: <Wallet size={20} /> },
    { name: 'Daily Salary', icon: <DollarSign size={20} /> },
    { name: 'Transfer', icon: <Repeat size={20} /> },
    { name: 'Partners', icon: <Users size={20} /> },
    { name: 'Support', icon: <MessageSquare size={20} /> },
    { name: 'Settings', icon: <Settings size={20} /> },
  ];

  const handlePageClick = (page: ActivePage) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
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
        <div className="bg-[#11161d] border border-[#1e242c] rounded-3xl p-8 relative overflow-hidden">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 bg-transparent border border-[#00a3ff]/30 rounded-xl flex items-center justify-center text-[#00a3ff]">
              <Wallet2 size={24} />
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mb-1">Total Balance</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                ${user.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
            <button onClick={() => setShowDeposit(true)} className="bg-[#00a3ff] hover:bg-[#00b0ff] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-[#00a3ff]/10">
              <Plus size={18} /> Deposit
            </button>
            <button onClick={() => handlePageClick('Wallet')} className="bg-[#1c222d] border border-[#1e242c] hover:bg-[#252c38] py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 text-white transition-all">
              <ArrowUpRight size={18} /> Withdraw
            </button>
          </div>
          <button className="w-full bg-[#1c222d] border border-[#1e242c] mt-4 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 text-white transition-all hover:bg-[#252c38]">
            <Clock size={18} /> Profit Share
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4">
              <div className="w-10 h-10 bg-transparent border border-[#00a3ff]/20 rounded-xl flex items-center justify-center text-[#00a3ff]">
                 <Wallet size={18} />
              </div>
              <div>
                <p className="text-2xl font-black text-white">${user.availableBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Available Balance</p>
              </div>
           </div>
           <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4">
              <div className="w-10 h-10 bg-transparent border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
                 <TrendingUp size={18} />
              </div>
              <div>
                <p className="text-2xl font-black text-white">${user.todayProfit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Today's Profit</p>
              </div>
           </div>
           <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4">
              <div className="w-10 h-10 bg-transparent border border-[#00a3ff]/20 rounded-xl flex items-center justify-center text-[#00a3ff]">
                 <BarChart2 size={18} />
              </div>
              <div>
                <p className="text-2xl font-black text-white">{user.activeTrades}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Active Trades</p>
              </div>
           </div>
           <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6 flex flex-col gap-4">
              <div className="w-10 h-10 bg-transparent border border-[#00a3ff]/20 rounded-xl flex items-center justify-center text-[#00a3ff]">
                 <Users size={18} />
              </div>
              <div>
                <p className="text-2xl font-black text-white">{user.totalPartners}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Total Partners</p>
              </div>
           </div>
        </div>

        {/* Start New Cycle Section */}
        <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-8">
           <h3 className="text-xl font-bold mb-2">Start New Arbitrage Cycle</h3>
           <p className="text-sm text-gray-500 mb-6">Lock your funds for 24 hours and earn daily returns</p>
           <button className="w-full bg-[#1c222d] border border-[#1e242c] py-4 rounded-xl font-bold text-sm text-white hover:bg-[#252c38] transition-all">Start Cycle</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm animate-in fade-in duration-300 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-[280px] bg-[#11161d] border-r border-[#1e242c] z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        {/* Sidebar Header with Logo */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00a3ff] rounded-xl flex items-center justify-center">
               <Zap size={20} className="text-white fill-white" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter text-[#00a3ff]">ArbniX</span>
              <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">AI POWERED</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-gray-500 hover:text-white md:hidden"><X size={24} /></button>
        </div>
        
        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button 
              key={item.name} 
              onClick={() => handlePageClick(item.name)} 
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all font-medium ${activePage === item.name ? 'text-[#00a3ff]' : 'text-gray-400 hover:text-white'}`}
            >
              <span className={activePage === item.name ? 'text-[#00a3ff]' : 'text-gray-500'}>{item.icon}</span>
              <span className="text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        {/* Sidebar Bottom Profile */}
        <div className="p-4 border-t border-[#1e242c]">
          <div className="flex items-center justify-between bg-transparent p-4 rounded-2xl hover:bg-white/5 cursor-pointer group">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-10 h-10 bg-[#00a3ff]/10 text-[#00a3ff] rounded-xl flex items-center justify-center font-bold shrink-0">
                {user.fullName.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex flex-col truncate">
                <span className="text-sm font-bold truncate text-white">{user.fullName}</span>
                <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest mt-0.5">ID: {user.referralCode}</span>
              </div>
            </div>
            <button onClick={onLogout} className="p-2 text-gray-600 hover:text-red-500 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-[280px]">
        {/* Header */}
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 bg-transparent text-white md:hidden">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">{activePage}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={() => setShowDeposit(true)} className="w-10 h-10 bg-[#00a3ff] rounded-xl flex items-center justify-center shadow-lg shadow-[#00a3ff]/20 hover:scale-105 transition-all">
              <Plus size={20} />
            </button>
            <button className="w-10 h-10 bg-[#1c222d] border border-[#1e242c] rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all">
              <Download size={18} />
            </button>
            <button className="w-10 h-10 bg-[#1c222d] border border-[#1e242c] rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all">
              <Bell size={20} />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-y-auto pb-32">
          {activePage === 'Dashboard' ? renderDashboard() : (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center opacity-30">
              <div className="w-20 h-20 border-2 border-dashed border-gray-600 rounded-full flex items-center justify-center mb-6">
                <Clock size={32} />
              </div>
              <p className="text-base font-bold uppercase tracking-[0.3em]">{activePage} Section Coming Soon</p>
            </div>
          )}
          
          {user.role === 'admin' && (
            <div className="max-w-7xl mx-auto mt-12">
              <button 
                onClick={onOpenAdmin} 
                className="w-full bg-amber-500/10 border border-amber-500/30 text-amber-500 py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-amber-500/20 transition-all shadow-2xl"
              >
                <Settings size={20} /> Master Control Panel
              </button>
            </div>
          )}
        </main>
      </div>

      {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </div>
  );
};
