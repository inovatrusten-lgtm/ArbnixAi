import { useState, useRef, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useUserProfile } from '@/hooks/use-user-data';
import { useSupportHistory, useSendMessage } from '@/hooks/use-support';
import { Menu, Send, MessageSquare, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Support() {
  const { data: user } = useUserProfile();
  const { data: messages, isLoading } = useSupportHistory();
  const { mutate: sendMessage, isPending } = useSendMessage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="w-full min-h-screen bg-[#0b0e14] text-white flex font-['Inter']">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />

      <div className="flex-1 flex flex-col md:ml-[280px]">
        <header className="px-6 py-5 flex items-center justify-between bg-[#0b0e14]/90 backdrop-blur-xl sticky top-0 z-30 border-b border-[#1e242c]">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2.5 bg-transparent text-white md:hidden hover:bg-white/5 rounded-lg transition-colors">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-white">Live Support</h1>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 flex flex-col h-[calc(100vh-80px)]">
          <div className="bg-[#11161d] border border-[#1e242c] rounded-[2rem] flex-1 flex flex-col overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-[#1e242c] bg-[#161b22] flex items-center gap-4">
               <div className="w-12 h-12 bg-[#00a3ff]/20 rounded-xl flex items-center justify-center">
                 <MessageSquare className="text-[#00a3ff]" size={24} />
               </div>
               <div>
                  <p className="text-lg font-black uppercase tracking-tight text-white">Support Team</p>
                  <p className="text-xs text-emerald-500 font-bold uppercase tracking-widest mt-1">Online</p>
               </div>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-[#0d1117] scroll-smooth">
              {isLoading && (
                <div className="flex justify-center py-10">
                  <Loader2 className="animate-spin text-gray-500" />
                </div>
              )}
              
              {!isLoading && messages?.length === 0 && (
                 <div className="text-center py-20 opacity-30">
                    <p className="text-sm uppercase tracking-widest">Start a conversation</p>
                 </div>
              )}

              {messages?.map((m: any) => (
                <div key={m.id} className={`flex ${m.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] sm:max-w-[70%] p-4 sm:p-6 rounded-3xl text-sm leading-relaxed shadow-xl ${
                    m.senderId === user?.id 
                      ? 'bg-[#00a3ff] text-white rounded-br-none' 
                      : 'bg-[#1c222d] border border-[#30363d] text-gray-200 rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 sm:p-6 bg-[#161b22] border-t border-[#1e242c] flex gap-3">
              <input 
                type="text" 
                className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-2xl px-6 py-4 text-sm outline-none focus:border-[#00a3ff] text-white transition-colors" 
                placeholder="Type your message..."
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                disabled={isPending}
              />
              <Button 
                onClick={handleSend} 
                disabled={isPending}
                className="bg-[#00a3ff] hover:bg-[#0090e0] w-14 h-14 rounded-2xl text-white shadow-xl shadow-[#00a3ff]/20 p-0 flex items-center justify-center"
              >
                {isPending ? <Loader2 className="animate-spin" size={20} /> : <Send size={24} />}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
