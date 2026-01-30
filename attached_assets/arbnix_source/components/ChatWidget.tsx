
import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Headset } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { User, ChatMessage, SupportThread } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load user and sync messages
  useEffect(() => {
    const savedUser = localStorage.getItem('arbnix_user');
    if (savedUser) {
      const user = JSON.parse(savedUser) as User;
      setCurrentUser(user);
      syncMessages(user.id);
    }

    const interval = setInterval(() => {
      if (currentUser) syncMessages(currentUser.id);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentUser?.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const syncMessages = (userId: string) => {
    const allThreads = JSON.parse(localStorage.getItem('arbnix_support_threads') || '{}');
    const userThread = allThreads[userId] as SupportThread;
    
    if (userThread) {
      setMessages(userThread.messages);
    } else if (messages.length === 0) {
      setMessages([{
        id: 'welcome',
        senderId: 'bot',
        senderName: 'ArbNiX AI',
        text: 'Hello! Welcome to ArbNiX Support. How can we help you today?',
        timestamp: Date.now(),
        role: 'bot'
      }]);
    }
  };

  const handleSend = async () => {
    if (!message.trim() || !currentUser) return;
    
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      senderName: currentUser.fullName,
      text: message,
      timestamp: Date.now(),
      role: 'user'
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setMessage('');

    // Update shared storage
    const allThreads = JSON.parse(localStorage.getItem('arbnix_support_threads') || '{}');
    allThreads[currentUser.id] = {
      userId: currentUser.id,
      userName: currentUser.fullName,
      lastMessage: message,
      lastUpdate: Date.now(),
      messages: newMessages,
      unread: true
    };
    localStorage.setItem('arbnix_support_threads', JSON.stringify(allThreads));

    // Fallback AI Response if no admin is responding
    setIsTyping(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: message,
        config: {
          systemInstruction: 'You are ArbNiX AI Support. Professional, concise. If a question is complex, tell them a human agent is being notified.',
        },
      });

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        senderId: 'bot',
        senderName: 'ArbNiX AI',
        text: response.text || 'An agent will be with you shortly.',
        timestamp: Date.now(),
        role: 'bot'
      };

      const finalMessages = [...newMessages, botMsg];
      setMessages(finalMessages);
      
      const updatedThreads = JSON.parse(localStorage.getItem('arbnix_support_threads') || '{}');
      updatedThreads[currentUser.id].messages = finalMessages;
      localStorage.setItem('arbnix_support_threads', JSON.stringify(updatedThreads));
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  if (!currentUser || currentUser.role === 'admin') return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-[#161b22] border border-[#30363d] w-[320px] h-[480px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="bg-[#00a3ff] p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <Headset size={20} />
              <span className="font-bold text-sm">ArbNiX Help Center</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0d1117] scroll-smooth">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-[11px] leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#00a3ff] text-white rounded-br-none' 
                    : 'bg-[#1c222d] border border-[#30363d] text-gray-200 rounded-bl-none'
                }`}>
                  <p className="font-bold opacity-50 mb-1 text-[9px] uppercase tracking-tighter">
                    {msg.role === 'user' ? 'You' : msg.senderName}
                  </p>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#1c222d] border border-[#30363d] p-3 rounded-2xl rounded-bl-none text-[10px] text-gray-500 animate-pulse">
                  AI is processing...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-[#161b22] border-t border-[#30363d] flex gap-2">
            <input 
              type="text" 
              placeholder="Ask support..."
              className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-[#00a3ff] outline-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="bg-[#00a3ff] p-2.5 rounded-xl hover:bg-[#0082cc] transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#00a3ff] text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center relative group"
        >
          <MessageCircle size={28} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#0b0e14]"></span>
          <span className="absolute right-full mr-3 bg-white text-[#0b0e14] text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Chat with us</span>
        </button>
      )}
    </div>
  );
};
