
import React, { useState, useEffect } from 'react';
import { AuthView } from './components/Auth';
import { DashboardView } from './components/Dashboard';
import { AdminView } from './components/AdminPanel';
import { ChatWidget } from './components/ChatWidget';
import { User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'auth' | 'dashboard' | 'admin'>('auth');

  // Load user from local storage and handle routing
  useEffect(() => {
    const savedUser = localStorage.getItem('arbnix_user');
    let user: User | null = null;
    
    if (savedUser) {
      user = JSON.parse(savedUser);
      setCurrentUser(user);
    }

    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#admin' && user?.role === 'admin') {
        setView('admin');
      } else if (user) {
        setView('dashboard');
      } else {
        setView('auth');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('arbnix_user', JSON.stringify(user));
    if (user.role === 'admin') {
      window.location.hash = '#admin';
    } else {
      setView('dashboard');
      window.location.hash = '#dashboard';
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('arbnix_user');
    setView('auth');
    window.location.hash = '';
  };

  const updateBalance = (newBalances: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...newBalances };
      setCurrentUser(updatedUser);
      localStorage.setItem('arbnix_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white selection:bg-[#00a3ff] selection:text-white">
      {view === 'auth' && (
        <AuthView onLogin={handleLogin} />
      )}
      
      {view === 'dashboard' && currentUser && (
        <DashboardView 
          user={currentUser} 
          onLogout={handleLogout} 
          onOpenAdmin={() => setView('admin')}
        />
      )}

      {view === 'admin' && currentUser && (
        <AdminView 
          user={currentUser} 
          onBack={() => setView('dashboard')} 
          onUpdate={updateBalance} 
        />
      )}

      <ChatWidget />
    </div>
  );
};

export default App;
