'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';
import { Heart, Zap, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) { toast.error('Passwords do not match'); return; }
    if (password.length < 6) { toast.error('Password must be 6+ characters'); return; }
    setLoading(true);
    try {
      await register(email, password, name);
      toast.success('PLAYER CREATED — Welcome to VitalPath!');
      router.push('/dashboard');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success('WELCOME PLAYER!');
      router.push('/dashboard');
    } catch {
      toast.error('Google auth failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] cyber-grid flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-6 h-6 text-[#00FF88] animate-pulse" />
            <span className="font-pixel text-sm text-[#00FF88] neon-text-green">VITALPATH</span>
            <span className="font-pixel text-sm text-[#00FFFF]">AI</span>
          </div>
          <p className="font-mono text-xs text-[#6868AA]">NEW PLAYER REGISTRATION</p>
        </div>

        <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-8 relative shadow-[0_0_40px_rgba(0,255,136,0.08)]">
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#00FF88]" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#00FF88]" />

          <div className="font-pixel text-[9px] text-[#00FF88] mb-6 border-b border-[#2A2A4A] pb-3">
            {'>>> CREATE_PLAYER_PROFILE'}
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">PLAYER_NAME</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="Your name" required className="retro-input" />
            </div>
            <div>
              <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">EMAIL_ID</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="player@vitalpath.ai" required className="retro-input" />
            </div>
            <div>
              <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">PASSWORD</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Min. 6 characters" required className="retro-input pr-10" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6868AA] hover:text-[#00FF88]">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">CONFIRM_PASSWORD</label>
              <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)}
                placeholder="Repeat password" required className="retro-input" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full btn-retro-filled font-pixel text-[10px] py-3 flex items-center justify-center gap-2 mt-2">
              {loading ? (
                <><div className="retro-spinner w-4 h-4" /> CREATING...</>
              ) : (
                <><Zap className="w-4 h-4" /> CREATE PLAYER</>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#2A2A4A]" />
            <span className="font-pixel text-[7px] text-[#2A2A4A]">OR</span>
            <div className="flex-1 h-px bg-[#2A2A4A]" />
          </div>

          <button onClick={handleGoogle}
            className="w-full btn-retro btn-retro-cyan font-pixel text-[9px] py-3 flex items-center justify-center gap-2">
            <span>🌐</span> GOOGLE SIGNUP
          </button>

          <div className="mt-6 text-center font-pixel text-[8px] text-[#6868AA]">
            HAVE ACCOUNT?{' '}
            <Link href="/login" className="text-[#00FF88] hover:underline">LOGIN</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
