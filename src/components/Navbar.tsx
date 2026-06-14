'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Menu, X, Zap, Heart, Activity, Upload, Target, TrendingUp, Apple, MessageSquare, Trophy, User, LogOut, Dumbbell } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'DASHBOARD', icon: Activity },
  { href: '/upload', label: 'UPLOAD', icon: Upload },
  { href: '/goal-analysis', label: 'GOALS', icon: Target },
  { href: '/future-paths', label: 'FUTURES', icon: TrendingUp },
  { href: '/nutrition', label: 'NUTRITION', icon: Apple },
  { href: '/exercise', label: 'EXERCISE', icon: Dumbbell },
  { href: '/chat', label: 'AI CHAT', icon: MessageSquare },
  { href: '/leaderboard', label: 'SCORES', icon: Trophy },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#2A2A4A] bg-[#0A0A0F]/95 backdrop-blur-sm">
      {/* Top accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#00FF88] to-transparent opacity-60" />

      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link href={user ? '/dashboard' : '/'} className="flex items-center gap-2 group">
            <div className="relative">
              <Heart className="w-6 h-6 text-[#00FF88] animate-pulse" />
              <Zap className="w-3 h-3 text-[#00FFFF] absolute -top-1 -right-1" />
            </div>
            <span className="font-pixel text-[10px] text-[#00FF88] neon-text-green tracking-wider hidden sm:block">
              VITAL<span className="text-[#00FFFF]">PATH</span>
            </span>
            <span className="font-pixel text-[8px] text-[#FF00FF] hidden md:block">AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1 px-3 py-1.5 text-[9px] font-pixel transition-all
                    ${active
                      ? 'text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/40 shadow-[0_0_8px_rgba(0,255,136,0.3)]'
                      : 'text-[#6868AA] hover:text-[#00FF88] hover:bg-[#00FF88]/5 border border-transparent'
                    }`}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 border border-[#2A2A4A] hover:border-[#00FF88]/40 px-3 py-1.5 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-[#00FF88]/20 border border-[#00FF88]/40 flex items-center justify-center">
                    <span className="text-[#00FF88] font-pixel text-[8px]">
                      {user.displayName?.[0]?.toUpperCase() || 'U'}
                    </span>
                  </div>
                  <span className="text-[#00FF88] font-mono text-xs hidden sm:block">
                    {user.displayName?.split(' ')[0] || 'PLAYER'}
                  </span>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 w-48 bg-[#12121A] border border-[#2A2A4A] shadow-xl z-50">
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-3 text-[#C8C8FF] hover:text-[#00FF88] hover:bg-[#00FF88]/5 font-mono text-sm transition-all" onClick={() => setProfileOpen(false)}>
                      <User className="w-4 h-4" /> Profile
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-[#FF0044] hover:bg-[#FF0044]/10 font-mono text-sm transition-all">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="btn-retro text-[9px] py-2 px-3">LOGIN</Link>
                <Link href="/register" className="btn-retro-filled text-[9px] py-2 px-3">START</Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="lg:hidden text-[#6868AA] hover:text-[#00FF88] transition-colors"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#12121A] border-t border-[#2A2A4A]">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-6 py-3 font-pixel text-[9px] border-b border-[#1A1A2E] transition-all
                ${pathname === href ? 'text-[#00FF88] bg-[#00FF88]/5' : 'text-[#6868AA] hover:text-[#00FF88]'}`}
              onClick={() => setOpen(false)}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
