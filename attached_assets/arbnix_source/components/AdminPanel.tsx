
import React, { useState, useEffect, useRef } from 'react';
import { User, ChatMessage, SupportThread } from '../types';
import { ChevronLeft, ChevronRight, Save, ShieldAlert, RotateCcw, MessageSquare, Wallet, Send, Search, Users, Megaphone, User as UserIcon } from 'lucide-react';
import { ErrorOverlay } from './ErrorOverlay';

interface AdminPanelProps {
  user: User;
  onBack: () => void;
  onUpdate: (data: Partial<User>) => void;
}

export const AdminView: React.FC<AdminPanelProps> = ({ user, onBack, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'support' | 'global'>('users');
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<{ title: string; message: string } | null>(null);
  
  const [editFormData, setEditFormData] = useState({
    totalBalance: 0,
    availableBalance: 0,
    todayProfit: 0,
    activeTrades: 0,
    totalPartners: 0,
    systemBanner: ''
  });

  const [saving, setSaving] = useState(false);
  const [threads, setThreads] = useState<Record<string, SupportThread>>({});
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = () => {
      try {
        const users = JSON.parse(localStorage.getItem('arbnix_all_users') || '[]');
        setAllUsers(users);
        const allThreads = JSON.parse(localStorage.getItem('arbnix_support_threads') || '{}');
        setThreads(allThreads);
      } catch (e) {
        setError({ title: "Database Sync Failed", message: "Failed to synchronize with the local node. Data integrity might be compromised." });
      }
    };
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollTop = chatEndRef.current.scrollHeight;
    }
  }, [selectedThreadId, threads]);

  const handleUserSelect = (userToEdit: User) => {
    setSelectedUser(userToEdit);
    setEditFormData({
      totalBalance: userToEdit.totalBalance,
      availableBalance: userToEdit.availableBalance,
      todayProfit: userToEdit.todayProfit,
      activeTrades: userToEdit.activeTrades,
      totalPartners: userToEdit.totalPartners,
      systemBanner: userToEdit.systemBanner || ''
    });
  };

  const handleSaveUser = () => {
    if (!selectedUser) return;

    // Validation
    if (editFormData.totalBalance < 0 || editFormData.availableBalance < 0) {
      setError({ title: "Validation Error", message: "Financial fields cannot contain negative values. System protection prevents debt creation." });
      return;
    }

    setSaving(true);
    
    setTimeout(() => {
      try {
        // Randomly simulate a system failure to show off the error overlay logic
        if (Math.random() < 0.05) throw new Error("Local Storage Full");

        const updatedUsers = allUsers.map(u => 
          u.id === selectedUser.id ? { ...u, ...editFormData } : u
        );
        
        localStorage.setItem('arbnix_all_users', JSON.stringify(updatedUsers));
        setAllUsers(updatedUsers);
        
        if (selectedUser.id === user.id) {
          onUpdate(editFormData);
        }

        setSaving(false);
        setSelectedUser(null);
      } catch (err) {
        setSaving(false);
        setError({ title: "Write Access Error", message: "Unable to commit system overrides to the database. Verify storage permissions and try again." });
      }
    }, 800);
  };

  const sendReply = () => {
    if (!selectedThreadId || !replyText.trim()) {
      if (!replyText.trim()) {
        setError({ title: "Empty Response", message: "You cannot send an empty administrative response. Communication requires protocol data." });
      }
      return;
    }

    try {
      const thread = threads[selectedThreadId];
      const adminMsg: ChatMessage = {
        id: `admin-${Date.now()}`,
        senderId: 'admin',
        senderName: 'ArbNiX Official',
        text: replyText,
        timestamp: Date.now(),
        role: 'admin'
      };

      const updatedMessages = [...thread.messages, adminMsg];
      const updatedThreads = { ...threads };
      updatedThreads[selectedThreadId] = {
        ...thread,
        lastMessage: replyText,
        lastUpdate: Date.now(),
        messages: updatedMessages,
        unread: false
      };

      setThreads(updatedThreads);
      localStorage.setItem('arbnix_support_threads', JSON.stringify(updatedThreads));
      setReplyText('');
    } catch (err) {
      setError({ title: "Relay Link Severed", message: "Failed to send the administrative response to the client. The secure tunnel might be unstable." });
    }
  };

  const filteredUsers = allUsers.filter(u => 
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedThreads = (Object.values(threads) as SupportThread[]).sort((a, b) => b.lastUpdate - a.lastUpdate);

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] flex flex-col relative overflow-hidden">
      {error && (
        <ErrorOverlay 
          title={error.title} 
          message={error.message} 
          onClose={() => setError(null)} 
        />
      )}

      <header className="px-8 py-6 border-b border-[#1e242c] flex items-center justify-between bg-[#0d1117] sticky top-0 z-20">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-3 bg-[#161b22] rounded-2xl border border-[#30363d] hover:bg-white/5 transition-all">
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
            {sortedThreads.some(t => t.unread) && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#161b22]"></span>
            )}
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
          {activeTab === 'users' && !selectedUser && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-600" size={24} />
                <input 
                  type="text" 
                  placeholder="Universal account search by name, email, or client ID..." 
                  className="w-full bg-[#11161d] border border-[#1e242c] rounded-3xl pl-16 pr-8 py-6 text-base outline-none focus:border-[#00a3ff] shadow-2xl transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUsers.length === 0 ? (
                  <div className="col-span-full text-center py-40 opacity-10">
                     <UserIcon size={120} className="mx-auto mb-4" />
                     <p className="text-xl font-black uppercase tracking-widest">Database Empty</p>
                  </div>
                ) : (
                  filteredUsers.map(u => (
                    <div 
                      key={u.id} 
                      onClick={() => handleUserSelect(u)}
                      className="bg-[#11161d] border border-[#1e242c] p-8 rounded-[2rem] flex flex-col hover:border-[#00a3ff] transition-all cursor-pointer group shadow-lg"
                    >
                      <div className="flex items-center gap-6 mb-8">
                        <div className="w-16 h-16 bg-[#1c222d] group-hover:bg-[#00a3ff] rounded-2xl flex items-center justify-center text-gray-500 group-hover:text-white font-black text-xl uppercase transition-all shadow-inner">
                          {u.fullName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-lg font-black truncate">{u.fullName}</p>
                          <p className="text-xs text-[#00a3ff] font-bold uppercase tracking-widest opacity-60">ID: {u.referralCode}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl">
                        <div>
                          <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Managed Equity</p>
                          <p className="text-2xl font-black text-emerald-500">${u.totalBalance.toLocaleString()}</p>
                        </div>
                        <ChevronRight className="text-gray-700 group-hover:text-[#00a3ff] transition-all group-hover:translate-x-1" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'users' && selectedUser && (
            <div className="space-y-8 animate-in slide-in-from-right duration-400">
              <button onClick={() => setSelectedUser(null)} className="flex items-center gap-3 text-sm text-gray-500 font-black uppercase hover:text-white transition-all">
                <ChevronLeft size={20} /> Return to Directory
              </button>

              <div className="bg-[#11161d] border border-[#1e242c] p-10 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                 <div className="w-24 h-24 bg-[#00a3ff] rounded-[2rem] flex items-center justify-center font-black text-white text-4xl shadow-2xl shadow-[#00a3ff]/30">
                    {selectedUser.fullName.charAt(0)}
                 </div>
                 <div className="text-center md:text-left">
                    <h3 className="text-4xl font-black tracking-tighter">{selectedUser.fullName}</h3>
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

              <button onClick={handleSaveUser} disabled={saving} className="w-full bg-[#00a3ff] py-7 rounded-3xl font-black text-sm uppercase tracking-[0.4em] flex items-center justify-center gap-4 shadow-2xl shadow-[#00a3ff]/30 active:scale-[0.98] transition-all disabled:opacity-50 mt-8 text-white">
                {saving ? <RotateCcw size={24} className="animate-spin" /> : <Save size={24} />}
                {saving ? 'SYNCHRONIZING CLUSTER...' : 'COMMIT SYSTEM CHANGES'}
              </button>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="h-[75vh] animate-in slide-in-from-bottom duration-400">
               {selectedThreadId ? (
                 <div className="flex flex-col h-full gap-6">
                    <button onClick={() => setSelectedThreadId(null)} className="flex items-center gap-2 text-sm text-gray-500 font-black uppercase hover:text-white transition-all">
                      <ChevronLeft size={20} /> Back to Communications
                    </button>
                    <div className="bg-[#11161d] border border-[#1e242c] rounded-[3rem] flex-1 flex flex-col overflow-hidden shadow-2xl">
                      <div className="p-8 border-b border-[#1e242c] bg-[#161b22] flex items-center gap-6">
                         <div className="w-16 h-16 bg-[#00a3ff] rounded-[1.5rem] flex items-center justify-center text-xl font-black text-white">{threads[selectedThreadId].userName.charAt(0)}</div>
                         <div>
                            <p className="text-2xl font-black uppercase tracking-tight text-white">{threads[selectedThreadId].userName}</p>
                            <p className="text-xs text-emerald-500 font-bold uppercase tracking-widest mt-1">Direct Secure Line • Established</p>
                         </div>
                      </div>
                      <div ref={chatEndRef} className="flex-1 p-8 overflow-y-auto space-y-6 bg-[#0d1117] scroll-smooth">
                        {threads[selectedThreadId].messages.map(m => (
                          <div key={m.id} className={`flex ${m.role === 'admin' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] p-6 rounded-3xl text-sm leading-relaxed shadow-xl ${m.role === 'admin' ? 'bg-[#00a3ff] text-white rounded-br-none' : 'bg-[#1c222d] border border-[#30363d] text-gray-200 rounded-bl-none'}`}>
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
                          onKeyDown={e => e.key === 'Enter' && sendReply()}
                        />
                        <button onClick={sendReply} className="bg-[#00a3ff] px-8 rounded-2xl text-white shadow-2xl shadow-[#00a3ff]/20 active:scale-90 transition-all">
                          <Send size={24} />
                        </button>
                      </div>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-6">
                    <h2 className="text-3xl font-black">Active Communication Hub</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                       {sortedThreads.length === 0 ? (
                         <div className="col-span-full py-40 text-center opacity-10">
                            <MessageSquare size={120} className="mx-auto" />
                         </div>
                       ) : (
                         sortedThreads.map(thread => (
                           <div 
                             key={thread.userId} 
                             onClick={() => setSelectedThreadId(thread.userId)}
                             className={`p-8 rounded-[2rem] border transition-all cursor-pointer flex flex-col gap-4 relative group ${thread.unread ? 'bg-[#00a3ff]/5 border-[#00a3ff]/50 shadow-2xl shadow-[#00a3ff]/10' : 'bg-[#11161d] border-[#1e242c] hover:bg-white/5'}`}
                           >
                              <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl ${thread.unread ? 'bg-[#00a3ff] text-white shadow-xl' : 'bg-[#161b22] text-gray-500'}`}>
                                   {thread.userName.charAt(0)}
                                </div>
                                <div className="min-w-0">
                                   <p className="text-lg font-black uppercase tracking-tight truncate text-white">{thread.userName}</p>
                                   <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Support Ticket</p>
                                </div>
                              </div>
                              <p className="text-xs text-gray-400 font-medium leading-relaxed truncate">{thread.lastMessage}</p>
                              {thread.unread && (
                                <div className="absolute top-6 right-6 flex items-center gap-2">
                                   <span className="text-[10px] font-black text-[#00a3ff] uppercase tracking-widest">New Message</span>
                                   <span className="w-3 h-3 bg-[#00a3ff] rounded-full animate-ping"></span>
                                </div>
                              )}
                           </div>
                         ))
                       )}
                    </div>
                 </div>
               )}
            </div>
          )}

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
};
