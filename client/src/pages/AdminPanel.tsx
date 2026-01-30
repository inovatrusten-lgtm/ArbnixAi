import { useState, useRef, useEffect } from 'react';
import { useUserProfile } from '@/hooks/use-user-data';
import { useLocation } from 'wouter';
import { 
  useAdminUsers, useAdminUpdateUser, 
  useAdminSupportThreads, useAdminThreadMessages, useAdminReply 
} from '@/hooks/use-admin';
import { 
  ChevronLeft, Users, MessageSquare, Megaphone, 
  Search, ShieldAlert, Save, RotateCcw, Send, Loader2, ChevronRight
} from 'lucide-react';

export default function AdminPanel() {
  const { data: user } = useUserProfile();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'users' | 'support' | 'global'>('users');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [replyText, setReplyText] = useState('');
  
  // Queries
  const { data: users, isLoading: usersLoading } = useAdminUsers();
  const { mutate: updateUser, isPending: isSaving } = useAdminUpdateUser();
  const { data: threads, isLoading: threadsLoading } = useAdminSupportThreads();
  const { data: threadMessages } = useAdminThreadMessages(selectedThreadId);
  const { mutate: sendReply } = useAdminReply();
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Form State
  const [editFormData, setEditFormData] = useState({
    totalBalance: 0,
    availableBalance: 0,
    todayProfit: 0,
    activeTrades: 0,
    systemBanner: ''
  });

  useEffect(() => {
    if (user && user.role !== 'admin') {
      setLocation('/');
    }
  }, [user, setLocation]);

  useEffect(() => {
    if (selectedUser) {
      setEditFormData({
        totalBalance: Number(selectedUser.totalBalance),
        availableBalance: Number(selectedUser.availableBalance),
        todayProfit: Number(selectedUser.todayProfit),
        activeTrades: Number(selectedUser.activeTrades),
        systemBanner: selectedUser.systemBanner || ''
      });
    }
  }, [selectedUser]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [threadMessages]);

  const handleSaveUser = () => {
    if (!selectedUser) return;
    updateUser({ 
      id: selectedUser.id, 
      data: {
        totalBalance: editFormData.totalBalance.toString(),
        availableBalance: editFormData.availableBalance.toString(),
        todayProfit: editFormData.todayProfit.toString(),
        activeTrades: editFormData.activeTrades,
        systemBanner: editFormData.systemBanner
      }
    });
  };

  const handleReply = () => {
    if (!selectedThreadId || !replyText.trim()) return;
    sendReply({ userId: selectedThreadId, text: replyText });
    setReplyText('');
  };

  const filteredUsers = users?.filter((u: any) => 
    u.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] flex flex-col relative overflow-hidden font-['Inter'] text-white">
      <header className="px-8 py-6 border-b border-[#1e242c] flex items-center justify-between bg-[#0d1117] sticky top-0 z-20">
        <div className="flex items-center gap-6">
          <button onClick={() => setLocation('/')} className="p-3 bg-[#161b22] rounded-2xl border border-[#30363d] hover:bg-white/5 transition-all text-white">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Command Center</h1>
            <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mt-0.5">Global Admin Access Enabled</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-[#161b22] p-2 rounded-2xl border border-[#30363d]">
           <button 
            onClick={() => { setActiveTab('users'); setSelectedUser(null); }} 
            className={`px-6 py-3 rounded-xl transition-all flex items-center gap-3 ${activeTab === 'users' ? 'bg-[#00a3ff] text-white shadow-xl' : 'text-gray-500 hover:text-gray-300'}`}
           >
            <Users size={20} />
            <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">Users</span>
           </button>
           <button 
            onClick={() => setActiveTab('support')} 
            className={`px-6 py-3 rounded-xl transition-all relative flex items-center gap-3 ${activeTab === 'support' ? 'bg-[#00a3ff] text-white shadow-xl' : 'text-gray-500 hover:text-gray-300'}`}
           >
            <MessageSquare size={20} />
            <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">Support</span>
           </button>
           <button 
            onClick={() => setActiveTab('global')} 
            className={`px-6 py-3 rounded-xl transition-all flex items-center gap-3 ${activeTab === 'global' ? 'bg-[#00a3ff] text-white shadow-xl' : 'text-gray-500 hover:text-gray-300'}`}
           >
            <Megaphone size={20} />
            <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">Global</span>
           </button>
        </div>
      </header>

      <main className="flex-1 p-8 overflow-y-auto pb-40">
        <div className="max-w-7xl mx-auto text-white">
          
          {/* USERS TAB */}
          {activeTab === 'users' && !selectedUser && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-600" size={24} />
                <input 
                  type="text" 
                  placeholder="Universal account search by name, email, or client ID..." 
                  className="w-full bg-[#11161d] border border-[#1e242c] rounded-3xl pl-16 pr-8 py-6 text-base outline-none focus:border-[#00a3ff] shadow-2xl transition-all text-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {usersLoading ? (
                  <div className="col-span-full flex justify-center py-20"><Loader2 className="animate-spin text-[#00a3ff]" size={40} /></div>
                ) : filteredUsers?.length === 0 ? (
                  <div className="col-span-full text-center py-40 opacity-10">
                     <Users size={120} className="mx-auto mb-4" />
                     <p className="text-xl font-black uppercase tracking-widest">Database Empty</p>
                  </div>
                ) : (
                  filteredUsers?.map((u: any) => (
                    <div 
                      key={u.id} 
                      onClick={() => setSelectedUser(u)}
                      className="bg-[#11161d] border border-[#1e242c] p-8 rounded-[2rem] flex flex-col hover:border-[#00a3ff] transition-all cursor-pointer group shadow-lg"
                    >
                      <div className="flex items-center gap-6 mb-8">
                        <div className="w-16 h-16 bg-[#1c222d] group-hover:bg-[#00a3ff] rounded-2xl flex items-center justify-center text-gray-500 group-hover:text-white font-black text-xl uppercase transition-all shadow-inner">
                          {u.fullName?.charAt(0) || 'U'}
                        </div>
                        <div className="min-w-0">
                          <p className="text-lg font-black truncate text-white">{u.fullName}</p>
                          <p className="text-xs text-[#00a3ff] font-bold uppercase tracking-widest opacity-60">ID: {u.referralCode || '---'}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl">
                        <div>
                          <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Managed Equity</p>
                          <p className="text-2xl font-black text-emerald-500">${Number(u.totalBalance).toLocaleString()}</p>
                        </div>
                        <ChevronRight className="text-gray-700 group-hover:text-[#00a3ff] transition-all group-hover:translate-x-1" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* USER EDIT MODE */}
          {activeTab === 'users' && selectedUser && (
            <div className="space-y-8 animate-in slide-in-from-right duration-400">
              <button onClick={() => setSelectedUser(null)} className="flex items-center gap-3 text-sm text-gray-500 font-black uppercase hover:text-white transition-all">
                <ChevronLeft size={20} /> Return to Directory
              </button>

              <div className="bg-[#11161d] border border-[#1e242c] p-10 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                 <div className="w-24 h-24 bg-[#00a3ff] rounded-[2rem] flex items-center justify-center font-black text-white text-4xl shadow-2xl shadow-[#00a3ff]/30">
                    {selectedUser.fullName?.charAt(0)}
                 </div>
                 <div className="text-center md:text-left">
                    <h3 className="text-4xl font-black tracking-tighter text-white">{selectedUser.fullName}</h3>
                    <p className="text-lg text-[#00a3ff] font-bold uppercase tracking-[0.2em]">{selectedUser.email}</p>
                 </div>
                 <div className="flex-1" />
                 <div className="flex flex-col items-center md:items-end">
                    <span className="bg-emerald-500/10 text-emerald-500 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-500/20">Active Trader</span>
                    <p className="text-[10px] text-gray-600 font-black uppercase mt-2">Member Since Oct 2024</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-3xl flex items-start gap-4">
                    <ShieldAlert size={28} className="text-amber-500 shrink-0" />
                    <div>
                       <p className="text-xs text-amber-500 font-black uppercase tracking-widest mb-1">Administrative Override</p>
                       <p className="text-[11px] text-amber-500/80 font-medium leading-relaxed">Changes committed here will instantly synchronize with the client's global wallet and trading history. Exercise caution.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Total Net Equity ($)</label>
                      <input type="number" className="w-full px-6 py-5 rounded-2xl border border-[#30363d] bg-[#0d1117] text-white font-black text-xl outline-none shadow-inner" value={editFormData.totalBalance} onChange={(e) => setEditFormData({...editFormData, totalBalance: Number(e.target.value)})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Withdrawable Limit ($)</label>
                      <input type="number" className="w-full px-6 py-5 rounded-2xl border border-[#30363d] bg-[#0d1117] text-white font-black text-xl outline-none shadow-inner" value={editFormData.availableBalance} onChange={(e) => setEditFormData({...editFormData, availableBalance: Number(e.target.value)})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">24h Profit Gain</label>
                      <input type="number" className="w-full px-6 py-5 rounded-2xl border border-[#30363d] bg-[#0d1117] text-white font-black text-xl outline-none shadow-inner" value={editFormData.todayProfit} onChange={(e) => setEditFormData({...editFormData, todayProfit: Number(e.target.value)})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Live AI Cycles</label>
                      <input type="number" className="w-full px-6 py-5 rounded-2xl border border-[#30363d] bg-[#0d1117] text-white font-black text-xl outline-none shadow-inner" value={editFormData.activeTrades} onChange={(e) => setEditFormData({...editFormData, activeTrades: Number(e.target.value)})} />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2 h-full flex flex-col">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Client Internal Message Hub</label>
                    <textarea 
                      className="flex-1 w-full px-6 py-6 rounded-3xl border border-[#30363d] bg-[#0d1117] text-white text-sm outline-none min-h-[200px] resize-none shadow-inner"
                      placeholder="Push a targeted announcement or directive to this user's dashboard only..."
                      value={editFormData.systemBanner}
                      onChange={(e) => setEditFormData({...editFormData, systemBanner: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <button onClick={handleSaveUser} disabled={isSaving} className="w-full bg-[#00a3ff] py-7 rounded-3xl font-black text-sm uppercase tracking-[0.4em] flex items-center justify-center gap-4 shadow-2xl shadow-[#00a3ff]/30 active:scale-[0.98] transition-all disabled:opacity-50 mt-8 text-white hover:bg-[#0090e0]">
                {isSaving ? <RotateCcw size={24} className="animate-spin" /> : <Save size={24} />}
                {isSaving ? 'SYNCHRONIZING CLUSTER...' : 'COMMIT SYSTEM CHANGES'}
              </button>
            </div>
          )}

          {/* SUPPORT TAB */}
          {activeTab === 'support' && (
            <div className="h-[75vh] animate-in slide-in-from-bottom duration-400">
               {selectedThreadId ? (
                 <div className="flex flex-col h-full gap-6">
                    <button onClick={() => setSelectedThreadId(null)} className="flex items-center gap-2 text-sm text-gray-500 font-black uppercase hover:text-white transition-all">
                      <ChevronLeft size={20} /> Back to Communications
                    </button>
                    <div className="bg-[#11161d] border border-[#1e242c] rounded-[3rem] flex-1 flex flex-col overflow-hidden shadow-2xl">
                      <div className="p-8 border-b border-[#1e242c] bg-[#161b22] flex items-center gap-6">
                         <div className="w-16 h-16 bg-[#00a3ff] rounded-[1.5rem] flex items-center justify-center text-xl font-black text-white">
                            {threads?.find((t:any) => t.userId === selectedThreadId)?.fullName?.charAt(0) || 'U'}
                         </div>
                         <div>
                            <p className="text-2xl font-black uppercase tracking-tight text-white">
                                {threads?.find((t:any) => t.userId === selectedThreadId)?.fullName}
                            </p>
                            <p className="text-xs text-emerald-500 font-bold uppercase tracking-widest mt-1">Direct Secure Line • Established</p>
                         </div>
                      </div>
                      <div className="flex-1 p-8 overflow-y-auto space-y-6 bg-[#0d1117] scroll-smooth">
                        {threadMessages?.map((m: any) => (
                          <div key={m.id} className={`flex ${m.senderId === 'admin' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] p-6 rounded-3xl text-sm leading-relaxed shadow-xl ${m.senderId === 'admin' ? 'bg-[#00a3ff] text-white rounded-br-none' : 'bg-[#1c222d] border border-[#30363d] text-gray-200 rounded-bl-none'}`}>
                              {m.text}
                            </div>
                          </div>
                        ))}
                        <div ref={chatEndRef} />
                      </div>
                      <div className="p-6 bg-[#161b22] border-t border-[#1e242c] flex gap-4">
                        <input 
                          type="text" 
                          className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-2xl px-8 py-5 text-sm outline-none focus:border-[#00a3ff] text-white" 
                          placeholder="Compose official administrative response..."
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && handleReply()}
                        />
                        <button onClick={handleReply} className="bg-[#00a3ff] px-8 rounded-2xl text-white shadow-2xl shadow-[#00a3ff]/20 active:scale-90 transition-all hover:bg-[#0090e0]">
                          <Send size={24} />
                        </button>
                      </div>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-6">
                    <h2 className="text-3xl font-black text-white">Active Communication Hub</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                       {threadsLoading ? (
                          <div className="col-span-full flex justify-center py-20"><Loader2 className="animate-spin text-[#00a3ff]" size={40} /></div>
                       ) : threads?.length === 0 ? (
                         <div className="col-span-full py-40 text-center opacity-10">
                            <MessageSquare size={120} className="mx-auto" />
                            <p className="mt-4 text-xl font-bold uppercase">No active threads</p>
                         </div>
                       ) : (
                         threads?.map((thread: any) => (
                           <div 
                             key={thread.userId} 
                             onClick={() => setSelectedThreadId(thread.userId)}
                             className="p-8 rounded-[2rem] border transition-all cursor-pointer flex flex-col gap-4 relative group bg-[#11161d] border-[#1e242c] hover:bg-white/5"
                           >
                              <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl bg-[#161b22] text-gray-500">
                                   {thread.fullName?.charAt(0)}
                                </div>
                                <div className="min-w-0">
                                   <p className="text-lg font-black uppercase tracking-tight truncate text-white">{thread.fullName}</p>
                                   <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Support Ticket</p>
                                </div>
                              </div>
                              <p className="text-xs text-gray-400 font-medium leading-relaxed truncate">{thread.lastMessage}</p>
                           </div>
                         ))
                       )}
                    </div>
                 </div>
               )}
            </div>
          )}

          {/* GLOBAL TAB */}
          {activeTab === 'global' && (
             <div className="space-y-12 animate-in slide-in-from-top duration-400">
                <div className="bg-[#11161d] border border-[#1e242c] p-12 rounded-[3.5rem] space-y-6 text-center shadow-2xl">
                   <div className="flex flex-col items-center gap-6">
                      <div className="w-24 h-24 bg-[#00a3ff]/10 rounded-full flex items-center justify-center text-[#00a3ff] shadow-inner">
                         <Megaphone size={48} />
                      </div>
                      <h3 className="text-5xl font-black tracking-tighter text-white">Global Master Suite</h3>
                   </div>
                   <p className="text-lg text-gray-500 max-w-2xl mx-auto font-medium">
                      Control system-wide deployments, transaction processing speeds, and global dashboard logic from this master configuration layer.
                   </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="p-12 border-4 border-dashed border-[#1e242c] rounded-[3rem] text-center opacity-20">
                      <p className="text-xs font-black text-white uppercase tracking-[0.5em]">Network Infrastructure v3.0</p>
                   </div>
                   <div className="p-12 border-4 border-dashed border-[#1e242c] rounded-[3rem] text-center opacity-20">
                      <p className="text-xs font-black text-white uppercase tracking-[0.5em]">Master Transaction Log</p>
                   </div>
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
}
