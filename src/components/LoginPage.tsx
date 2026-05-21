import React, { useState } from 'react';
import { useAuth, UserRole } from '../lib/auth';
import { Lock, User as UserIcon, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      // Simple logic for demo: 
      // admin -> SUPER_ADMIN
      // ops -> OPERATIONS
      // auditor -> AUDITOR
      let role: UserRole = 'SUPER_ADMIN';
      if (username === 'ops') role = 'OPERATIONS';
      if (username === 'audit') role = 'AUDITOR';
      
      login(username || 'admin', role);
      setLoading(false);
    }, 800);
  };

  const DEFAULT_ANIMATED_LOGO = "/logo_myna.mp4";

  return (
    <div className="min-h-screen bg-[#F5F7F9] flex relative overflow-hidden">
      {/* Left Side: Animation & Branding */}
      <div className="hidden lg:flex lg:w-3/5 bg-slate-900 relative items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
          <motion.div 
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#1677FF]/10 rounded-full"
          />
          <motion.div 
            animate={{ 
              rotate: -360,
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-400/10 rounded-full"
          />
        </div>

        {/* MYNA Tech Animation */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Central Hexagon Decoration */}
            <div className="w-64 h-64 border-2 border-[#1677FF]/30 rounded-[40px] rotate-45 flex items-center justify-center relative group">
              <div className="w-56 h-56 border border-blue-400/20 rounded-[35px] absolute" />
              <div className="w-full h-full absolute animate-pulse bg-[#1677FF]/5 rounded-[40px]" />
              
              {/* Spinning Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20px] border border-dashed border-[#1677FF]/20 rounded-full"
              />
              
              {/* Inner Animated Logo */}
              <div className="-rotate-45 relative z-20">
                <div className="w-32 h-32 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                  <video 
                    src={DEFAULT_ANIMATED_LOGO} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover mix-blend-screen opacity-90" 
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-16 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="space-y-1">
              <h1 className="text-8xl font-black text-white tracking-tighter leading-none">
                MYNA
              </h1>
              <h2 className="text-4xl font-bold text-[#1677FF] tracking-[0.3em] pl-1">
                百川智能
              </h2>
            </div>
            <div className="flex items-center gap-4 mt-8">
              <div className="h-px w-8 bg-[#1677FF]/30" />
              <p className="text-[#00000040] font-bold uppercase tracking-[0.5em] text-[10px]">
                Intelligence Aggregation Engine
              </p>
            </div>
          </motion.div>
        </div>

        {/* Floating Data Points Simulation */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 800 - 400, 
              y: Math.random() * 800 - 400,
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -100 - 50],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 3 + Math.random() * 5, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
          />
        ))}
      </div>

      {/* Right Side: Login Card */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white lg:bg-[#F5F7F9]">
        <div className="absolute top-0 left-0 w-full h-full lg:hidden overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[40%] bg-blue-100/50 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[40%] bg-[#E8E8E8]/50 rounded-full blur-[100px]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="lg:hidden text-center mb-10">
            <h1 className="text-3xl font-black text-[#000000D9] tracking-tight">MYNA 百川智能</h1>
            <p className="text-[#00000040] text-[14px] mt-2 font-medium uppercase tracking-widest">Login to Dashboard</p>
          </div>

          <div className="bg-white rounded-[40px] shadow-2xl shadow-slate-200/60 p-12 border border-[#F0F0F0] overflow-hidden relative">
            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-2xl font-black text-[#000000D9] mb-2">欢迎回来</h2>
              <p className="text-[#00000040] text-[14px] font-medium">请登录您的 MYNA 系统账号</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">账号名称</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00000040] group-focus-within:text-[#1677FF] transition-colors">
                    <UserIcon size={18} />
                  </div>
                  <input 
                    type="text"
                    required
                    placeholder="请输入账号名称"
                    className="w-full pl-12 pr-4 py-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[12px] text-[14px] font-bold focus:bg-white focus:border-[#1677FF] transition-all outline-none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">登录密码</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00000040] group-focus-within:text-[#1677FF] transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password"
                    required
                    placeholder="请输入密码..."
                    className="w-full pl-12 pr-4 py-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[12px] text-[14px] font-bold focus:bg-white focus:border-[#1677FF] transition-all outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 bg-[#1677FF] text-white rounded-[12px] text-[14px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-[0_2px_0_rgba(22,119,255,0.1)] flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <LogIn size={18} /> 进入 MYNA 系统
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-10 pt-10 border-t border-slate-50 grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-[12px] bg-[#FAFAFA] border border-[#F0F0F0] cursor-help group hover:bg-white hover:border-blue-100 transition-all">
                  <p className="text-[8px] font-black text-slate-300 uppercase mb-1">管理员</p>
                  <p className="text-[10px] font-bold text-[#00000073]">admin</p>
              </div>
              <div className="text-center p-3 rounded-[12px] bg-[#FAFAFA] border border-[#F0F0F0] cursor-help group hover:bg-white hover:border-blue-100 transition-all">
                  <p className="text-[8px] font-black text-slate-300 uppercase mb-1">运营</p>
                  <p className="text-[10px] font-bold text-[#00000073]">ops</p>
              </div>
              <div className="text-center p-3 rounded-[12px] bg-[#FAFAFA] border border-[#F0F0F0] cursor-help group hover:bg-white hover:border-blue-100 transition-all">
                  <p className="text-[8px] font-black text-slate-300 uppercase mb-1">审核</p>
                  <p className="text-[10px] font-bold text-[#00000073]">audit</p>
              </div>
            </div>
          </div>

          <p className="text-center mt-12 text-[#00000040] text-[10px] font-black uppercase tracking-[0.2em]">
            &copy; 2026 MYNA BAICHUAN TECH. ALL RIGHTS RESERVED
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
