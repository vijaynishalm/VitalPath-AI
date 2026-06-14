'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';
import { Heart, Zap, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('ACCESS GRANTED ✓');
      router.push('/dashboard');
    } catch {
      toast.error('ACCESS DENIED — Check credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success('GOOGLE AUTH SUCCESS ✓');
      router.push('/dashboard');
    } catch (error: any) {
  console.error(error);

  toast.error(
    error?.code || error?.message || 'Google auth failed'
  );
}
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] cyber-grid flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-6 h-6 text-[#00FF88] animate-pulse" />
            <span className="font-pixel text-sm text-[#00FF88] neon-text-green tracking-widest">VITALPATH</span>
            <span className="font-pixel text-sm text-[#00FFFF]">AI</span>
          </div>
          <p className="font-mono text-xs text-[#6868AA]">PLAYER LOGIN TERMINAL</p>
        </div>

        {/* Card */}
        <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-8 relative shadow-[0_0_40px_rgba(0,255,136,0.08)]">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#00FF88]" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#00FF88]" />

          <div className="font-pixel text-[9px] text-[#00FF88] mb-6 border-b border-[#2A2A4A] pb-3">
            {'>>> AUTHENTICATION REQUIRED'}
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">EMAIL_ID</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="player@vitalpath.ai"
                required
                className="retro-input"
              />
            </div>

            <div>
              <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">PASSWORD</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="retro-input pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6868AA] hover:text-[#00FF88]"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-retro-filled font-pixel text-[10px] py-3 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="retro-spinner w-4 h-4" /> AUTHENTICATING...</>
              ) : (
                <><Zap className="w-4 h-4" /> LOGIN</>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#2A2A4A]" />
            <span className="font-pixel text-[7px] text-[#2A2A4A]">OR</span>
            <div className="flex-1 h-px bg-[#2A2A4A]" />
          </div>

          {/* Google */}
          <button
            onClick={handleGoogle}
            className="w-full btn-retro btn-retro-cyan font-pixel text-[9px] py-3 flex items-center justify-center gap-2"
          >
            <span>🌐</span> GOOGLE LOGIN
          </button>

          <div className="mt-6 text-center font-pixel text-[8px] text-[#6868AA]">
            NEW PLAYER?{' '}
            <Link href="/register" className="text-[#00FF88] hover:underline">
              CREATE ACCOUNT
            </Link>
          </div>
        </div>

        {/* Demo hint */}
        <div className="mt-4 border border-[#2A2A4A] p-3 text-center">
          <p className="font-pixel text-[7px] text-[#6868AA]">
            DEMO: Add Firebase config in .env.local to enable auth
          </p>
        </div>
      </div>
    </div>
  );
}
