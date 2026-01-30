
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { COUNTRIES } from '../constants.tsx';
import { CongratulationsOverlay } from './CongratulationsOverlay';
import { ErrorOverlay } from './ErrorOverlay';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const AuthView: React.FC<AuthProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [referralCode, setReferralCode] = useState('6535609');
  const [agreed, setAgreed] = useState(false);
  const [showCongrats, setShowCongrats] = useState<'signup' | 'login' | null>(null);
  const [error, setError] = useState<{ title: string; message: string } | null>(null);
  const [pendingUser, setPendingUser] = useState<User | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) setReferralCode(ref);
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    country: '',
    mobileCode: '+00',
    mobile: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (mode === 'signup') {
        if (!agreed) {
          setError({ title: "Agreement Required", message: "You must accept the Terms of Service and Privacy Policy to create an account on the ArbNiX network." });
          return;
        }
        if (formData.password.length < 10) {
          setError({ title: "Security Alert", message: "Your security key is too short. It must contain at least 10 characters including uppercase, lowercase, and special symbols for maximum encryption." });
          return;
        }
      }

      if (mode === 'signin' && formData.email.toLowerCase() === 'admin@arbnix.com') {
        const adminUser: User = {
          id: 'admin-001',
          fullName: 'System Administrator',
          email: 'admin@arbnix.com',
          country: 'Global',
          mobile: '+000',
          referralCode: 'ADMIN',
          totalBalance: 0,
          availableBalance: 0,
          todayProfit: 0,
          activeTrades: 0,
          totalPartners: 0,
          role: 'admin'
        };
        onLogin(adminUser);
        return;
      }

      const allUsers = JSON.parse(localStorage.getItem('arbnix_all_users') || '[]');
      
      if (mode === 'signin') {
        const existing = allUsers.find((u: any) => u.email === formData.email);
        if (existing) {
          if (existing.password && existing.password !== formData.password) {
            setError({ title: "Access Denied", message: "The security key provided does not match our records for this protocol uplink. Please verify your credentials." });
            return;
          }
          setPendingUser(existing);
          setShowCongrats('login');
          return;
        } else {
          setError({ title: "Identity Not Found", message: "No account is registered with this email address. Please deploy a new identity via the 'Create Identity' tab." });
          return;
        }
      }

      // Signup Logic with Referrals
      const newUserReferralCode = Math.floor(1000000 + Math.random() * 8999999).toString();
      let updatedUsers = [...allUsers];
      
      if (referralCode) {
        updatedUsers = updatedUsers.map((u: User) => {
          if (u.referralCode === referralCode) {
            return { ...u, totalPartners: (u.totalPartners || 0) + 1 };
          }
          return u;
        });
      }

      const newUser: User = {
        id: `usr-${Date.now()}`,
        fullName: formData.fullName || 'ArbNiX Trader',
        email: formData.email,
        password: formData.password, // Storing for demo purposes
        country: formData.country || 'Not Specified',
        mobile: `${formData.mobileCode}${formData.mobile}`,
        referralCode: newUserReferralCode,
        totalBalance: 0.00,
        availableBalance: 0.00,
        todayProfit: 0.00,
        activeTrades: 0,
        totalPartners: 0,
        role: 'user'
      };

      updatedUsers.push(newUser);
      localStorage.setItem('arbnix_all_users', JSON.stringify(updatedUsers));

      setPendingUser(newUser);
      setShowCongrats('signup');
    } catch (err) {
      setError({ title: "System Failure", message: "An unexpected error occurred during the authentication handshake. Please check your connection and try again." });
    }
  };

  const finalizeAuth = () => {
    if (pendingUser) {
      onLogin(pendingUser);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#0b0e14] font-['Inter']">
      {showCongrats && (
        <CongratulationsOverlay type={showCongrats} onClose={finalizeAuth} />
      )}

      {error && (
        <ErrorOverlay 
          title={error.title} 
          message={error.message} 
          onClose={() => setError(null)} 
        />
      )}
      
      <div className="w-full max-w-[420px] bg-[#11161d] border border-[#1e242c] rounded-2xl overflow-hidden shadow-2xl pb-10">
        {/* Toggle Controls */}
        <div className="flex p-1.5 bg-[#1c222d] m-4 rounded-xl">
          <button 
            onClick={() => setMode('signin')}
            className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${mode === 'signin' ? 'bg-[#2d3544] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Sign In
          </button>
          <button 
            onClick={() => setMode('signup')}
            className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${mode === 'signup' ? 'bg-[#11161d] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Sign Up
          </button>
        </div>

        <div className="px-8 pt-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              {mode === 'signup' ? 'Start your arbitrage trading journey' : 'Access your arbitrage dashboard'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2.5">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#0d1117] text-white outline-none placeholder:text-gray-600"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2.5">Email Address</label>
              <input 
                type="email" 
                placeholder="trader@example.com"
                className="w-full px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#0d1117] text-white outline-none placeholder:text-gray-600"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2.5">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#0d1117] text-white outline-none placeholder:text-gray-600"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
              {mode === 'signup' && (
                <p className="text-[11px] text-gray-500 mt-2.5 leading-tight">
                  Min 10 chars with uppercase, lowercase, number & special character
                </p>
              )}
            </div>

            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2.5">Country</label>
                  <div className="relative">
                    <select 
                      className="w-full px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#0d1117] text-white outline-none appearance-none cursor-pointer"
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                      required
                    >
                      <option value="" disabled>Select your country</option>
                      {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2.5">Mobile Number</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      className="w-20 px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#1c222d] text-center text-gray-400 font-medium"
                      value={formData.mobileCode}
                      onChange={(e) => setFormData({...formData, mobileCode: e.target.value})}
                    />
                    <input 
                      type="text" 
                      placeholder="1234567890"
                      className="flex-1 px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#0d1117] text-white placeholder:text-gray-600"
                      value={formData.mobile}
                      onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                      required
                    />
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2.5 leading-tight">
                    Enter mobile number without country code
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2.5">Referral Code (Optional)</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3.5 rounded-xl border border-[#1e242c] bg-[#0d1117] text-white outline-none"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                  />
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <div className="relative flex items-center pt-0.5">
                    <input 
                      type="checkbox" 
                      id="terms"
                      className="w-5 h-5 rounded border-[#1e242c] bg-[#0d1117] text-[#00a3ff] focus:ring-0 cursor-pointer appearance-none checked:bg-[#00a3ff] transition-all"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                    />
                    {agreed && (
                      <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none left-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <label htmlFor="terms" className="text-sm text-gray-300 leading-normal cursor-pointer">
                    I agree to the <span className="text-[#00a3ff] hover:underline">Terms of Service</span> and <span className="text-[#00a3ff] hover:underline">Privacy Policy</span>
                  </label>
                </div>
              </>
            )}

            <button 
              type="submit"
              className="w-full bg-[#00a3ff] hover:bg-[#00b0ff] text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] mt-4 shadow-lg shadow-[#00a3ff]/20 text-sm"
            >
              {mode === 'signup' ? 'Send Verification Code' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
