import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { useAuth } from '@/hooks/use-auth';
import { Menu, Plus, Bell, Download, Settings as SettingsIcon, Loader2, User, Shield, Bell as BellIcon, LogOut } from 'lucide-react';
import { DepositModal } from '@/components/DepositModal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export default function Settings() {
  const { data: user, isLoading } = useUserProfile();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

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
            <h1 className="text-xl font-bold text-white">Settings</h1>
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
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                  <User size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Profile Information</h2>
                  <p className="text-xs text-gray-500">Your personal details</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Full Name</label>
                  <Input
                    type="text"
                    value={user?.fullName || ''}
                    disabled
                    className="bg-[#0b0e14] border-[#1e242c] py-5 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Email Address</label>
                  <Input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="bg-[#0b0e14] border-[#1e242c] py-5 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Country</label>
                  <Input
                    type="text"
                    value={user?.country || 'Not specified'}
                    disabled
                    className="bg-[#0b0e14] border-[#1e242c] py-5 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Referral Code</label>
                  <Input
                    type="text"
                    value={user?.referralCode || '---'}
                    disabled
                    className="bg-[#0b0e14] border-[#1e242c] py-5 rounded-xl text-white font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#00a3ff]/10 rounded-xl flex items-center justify-center text-[#00a3ff]">
                  <BellIcon size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Notifications</h2>
                  <p className="text-xs text-gray-500">Manage your alerts</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#0b0e14] border border-[#1e242c] rounded-xl">
                  <div>
                    <p className="font-bold text-sm">Push Notifications</p>
                    <p className="text-xs text-gray-500">Get notified about trades and deposits</p>
                  </div>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="flex items-center justify-between p-4 bg-[#0b0e14] border border-[#1e242c] rounded-xl">
                  <div>
                    <p className="font-bold text-sm">Email Alerts</p>
                    <p className="text-xs text-gray-500">Receive important updates via email</p>
                  </div>
                  <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
                </div>
              </div>
            </div>

            <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500">
                  <Shield size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Account Actions</h2>
                  <p className="text-xs text-gray-500">Manage your account</p>
                </div>
              </div>

              <Button
                onClick={() => logout()}
                className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 py-5 rounded-xl font-bold"
                data-testid="button-logout"
              >
                <LogOut size={18} className="mr-2" /> Sign Out
              </Button>
            </div>
          </div>
        </main>
      </div>

      {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} />}
    </div>
  );
}
