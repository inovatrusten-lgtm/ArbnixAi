import { 
  Home, BarChart2, Clock, Wallet, DollarSign, Repeat, 
  Users, MessageSquare, Settings, LogOut, Zap, X 
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useLocation } from 'wouter';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
}

export function Sidebar({ isOpen, onClose, user }: SidebarProps) {
  const { logout } = useAuth();
  const [location, setLocation] = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
    { name: 'Active Trades', path: '/active-trades', icon: <BarChart2 size={20} /> },
    { name: 'History', path: '/history', icon: <Clock size={20} /> },
    { name: 'Wallet', path: '/wallet', icon: <Wallet size={20} /> },
    { name: 'Daily Salary', path: '/salary', icon: <DollarSign size={20} /> },
    { name: 'Transfer', path: '/transfer', icon: <Repeat size={20} /> },
    { name: 'Partners', path: '/partners', icon: <Users size={20} /> },
    { name: 'Support', path: '/support', icon: <MessageSquare size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  if (user?.role === 'admin') {
    menuItems.push({ name: 'Admin Panel', path: '/admin', icon: <Settings size={20} className="text-amber-500" /> });
  }

  const handleNav = (path: string) => {
    setLocation(path);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm animate-in fade-in duration-300 md:hidden" 
          onClick={onClose} 
        />
      )}
      
      <aside className={cn(
        "fixed top-0 left-0 h-full w-[280px] bg-[#11161d] border-r border-[#1e242c] z-50 transform transition-transform duration-300 ease-in-out flex flex-col md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00a3ff] rounded-xl flex items-center justify-center shadow-lg shadow-[#00a3ff]/20">
               <Zap size={20} className="text-white fill-white" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter text-[#00a3ff]">ArbniX</span>
              <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">AI POWERED</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white md:hidden"><X size={24} /></button>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button 
              key={item.name} 
              onClick={() => handleNav(item.path)} 
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all font-medium group",
                location === item.path 
                  ? "bg-[#1c222d] text-[#00a3ff]" 
                  : "text-gray-400 hover:text-white hover:bg-[#1c222d]/50"
              )}
            >
              <span className={location === item.path ? "text-[#00a3ff]" : "text-gray-500 group-hover:text-gray-300"}>
                {item.icon}
              </span>
              <span className="text-sm font-semibold">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#1e242c]">
          <div className="flex items-center justify-between bg-transparent p-4 rounded-2xl hover:bg-white/5 cursor-pointer group transition-colors">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-10 h-10 bg-[#00a3ff]/10 text-[#00a3ff] rounded-xl flex items-center justify-center font-bold shrink-0 text-sm">
                {user?.fullName?.split(' ').map((n: string) => n[0]).join('').substring(0,2) || 'U'}
              </div>
              <div className="flex flex-col truncate">
                <span className="text-sm font-bold truncate text-white">{user?.fullName || 'User'}</span>
                <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest mt-0.5">ID: {user?.referralCode || '---'}</span>
              </div>
            </div>
            <button onClick={() => logout()} className="p-2 text-gray-600 hover:text-red-500 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
