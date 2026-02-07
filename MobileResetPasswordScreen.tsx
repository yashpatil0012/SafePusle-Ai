import { useState } from 'react';
import { RefreshCw, Mail, ArrowLeft } from 'lucide-react';

export default function MobileResetPasswordScreen() {
  const [email, setEmail] = useState('');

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
        {/* Back Button */}
        <button className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </button>

        {/* Large Circular Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/50 animate-pulse">
              <RefreshCw className="w-16 h-16 text-white" />
            </div>
            <div className="absolute inset-0 w-32 h-32 rounded-full border-4 border-cyan-400/30 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-white text-2xl mb-2">Reset Password</h1>
          <p className="text-slate-400 text-sm">
            Enter your email and we'll send you a link to reset your password
          </p>
        </div>

        {/* Email Input */}
        <div className="mb-6">
          <label className="block text-slate-300 text-sm mb-2">Email Address</label>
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

        {/* Send Reset Link Button */}
        <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-3.5 rounded-xl hover:from-cyan-500 hover:to-blue-600 transition-all shadow-lg shadow-cyan-500/30 mb-6">
          Send Reset Link
        </button>

        {/* Info Box */}
        <div className="bg-slate-800/50 border border-cyan-400/20 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-cyan-400/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Mail className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Check your email inbox and spam folder for the password reset link. The link will expire in 1 hour.
            </p>
          </div>
        </div>

        {/* Return to Login */}
        <div className="text-center mt-8">
          <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
            Return to Login
          </button>
        </div>
      </div>
    </div>
  );
}
