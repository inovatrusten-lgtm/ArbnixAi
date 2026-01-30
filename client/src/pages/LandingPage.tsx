import { Zap, ArrowRight, Shield, BarChart3, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0e14] text-white flex flex-col lg:flex-row font-['Inter']">
      {/* Left Content Section */}
      <div className="flex-1 p-8 lg:p-16 flex flex-col justify-center relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#00a3ff]/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto lg:mx-0">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-[#00a3ff] rounded-2xl flex items-center justify-center shadow-lg shadow-[#00a3ff]/20">
              <Zap size={24} className="text-white fill-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter text-white">ArbniX</span>
            </div>
          </div>

          <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6">
            Institutional <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00a3ff] to-emerald-400">Arbitrage</span>
            <br/> for Everyone.
          </h1>
          
          <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-xl">
            Leverage AI-powered high-frequency trading algorithms to capitalize on price discrepancies across major global exchanges.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#11161d] border border-[#1e242c] p-6 rounded-2xl">
              <BarChart3 className="text-[#00a3ff] mb-4" size={24} />
              <h3 className="font-bold text-white mb-1">AI Analysis</h3>
              <p className="text-xs text-gray-500">Real-time market scanning</p>
            </div>
            <div className="bg-[#11161d] border border-[#1e242c] p-6 rounded-2xl">
              <Shield className="text-emerald-500 mb-4" size={24} />
              <h3 className="font-bold text-white mb-1">Secure Vault</h3>
              <p className="text-xs text-gray-500">Institutional grade security</p>
            </div>
            <div className="bg-[#11161d] border border-[#1e242c] p-6 rounded-2xl">
              <Globe className="text-purple-500 mb-4" size={24} />
              <h3 className="font-bold text-white mb-1">Global Access</h3>
              <p className="text-xs text-gray-500">Trade from anywhere</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <Button 
               onClick={handleLogin}
               className="h-14 px-8 bg-[#00a3ff] hover:bg-[#0090e0] text-white rounded-xl font-bold text-base shadow-xl shadow-[#00a3ff]/20 transition-all hover:scale-[1.02]"
             >
               Access Dashboard
             </Button>
             <Button 
               className="h-14 px-8 bg-[#11161d] hover:bg-[#1a212b] text-white border border-[#1e242c] rounded-xl font-bold text-base transition-all"
             >
               View Live Markets
             </Button>
          </div>
        </div>
      </div>

      {/* Right Login Section */}
      <div className="lg:w-[480px] bg-[#11161d] border-l border-[#1e242c] p-8 lg:p-12 flex flex-col justify-center relative">
        <div className="max-w-sm mx-auto w-full space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400 text-sm">Sign in to access your trading portfolio</p>
          </div>

          <div className="space-y-4">
             <Button 
               onClick={handleLogin}
               className="w-full h-14 bg-white hover:bg-gray-100 text-black rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all"
             >
               <Zap className="fill-black" size={20} />
               Sign in with Replit
             </Button>
             
             <div className="relative py-4">
               <div className="absolute inset-0 flex items-center">
                 <div className="w-full border-t border-[#1e242c]"></div>
               </div>
               <div className="relative flex justify-center text-xs uppercase">
                 <span className="bg-[#11161d] px-2 text-gray-500">Secure Access</span>
               </div>
             </div>

             <div className="bg-[#0b0e14] border border-[#1e242c] p-6 rounded-xl text-center">
                <p className="text-xs text-gray-500 mb-3">Don't have an account?</p>
                <Button 
                  onClick={handleLogin}
                  variant="outline"
                  className="w-full h-12 border-[#30363d] text-white hover:bg-[#1e242c] rounded-xl font-semibold text-sm"
                >
                  Create Account
                </Button>
             </div>
          </div>

          <p className="text-center text-[10px] text-gray-600 leading-relaxed">
            By accessing the platform, you agree to our Terms of Service and Privacy Policy. 
            Trading cryptocurrencies involves significant risk and can result in the loss of your capital.
          </p>
        </div>
      </div>
    </div>
  );
}
