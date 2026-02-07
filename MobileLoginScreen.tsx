import { useState } from 'react';
import { Shield, Mail, Lock } from 'lucide-react';

export default function MobileLoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
      {/* Mobile Status Bar Mockup */}
      <div className="bg-slate-950 px-6 py-3 flex items-center justify-between">
        <span className="text-white text-xs">9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 border border-white rounded-sm" />
          <div className="w-1 h-1 bg-white rounded-full" />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8 pb-12">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
            <Shield className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-white text-2xl mb-2">Secure Plus</h1>
          <p className="text-slate-400 text-sm">Sign in to continue</p>
        </div>

        {/* Form */}
        <div className="space-y-4 mb-6">
          {/* Email Field */}
          <div>
            <label className="block text-slate-300 text-sm mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-slate-300 text-sm mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
              />
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
              Forgot Password?
            </button>
          </div>
        </div>

        {/* Login Button */}
        <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-3.5 rounded-xl hover:from-cyan-500 hover:to-blue-600 transition-all shadow-lg shadow-cyan-500/30 mb-6">
          Login
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-slate-800" />
          <span className="text-slate-500 text-sm">or</span>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Social Login */}
        <div className="space-y-3">
          {/* Google */}
          <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl transition-all">
            <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
              <span className="text-xs">G</span>
            </div>
            <span className="text-white">Continue with Google</span>
          </button>

          {/* Facebook */}
          <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl transition-all">
            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">f</span>
            </div>
            <span className="text-white">Continue with Facebook</span>
          </button>
        </div>
      </div>
    </div>
  );
}
