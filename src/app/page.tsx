'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Zap, Upload, Target, TrendingUp, Apple, MessageSquare, Trophy, Shield, Activity, ChevronRight } from 'lucide-react';

const TITLE_CHARS = 'VITALPATH AI';

const features = [
  { icon: Upload, color: '#00FF88', label: 'SCAN REPORTS', desc: 'Upload blood work, lab reports, ECG. AI reads & explains complex markers in plain language.' },
  { icon: Activity, color: '#00FFFF', label: 'VITAL SCORE', desc: 'Get a 0-100 health score based on your markers. Track progress over time.' },
  { icon: Target, color: '#FF00FF', label: 'GOAL VALIDATE', desc: 'Set health goals. AI checks if they\'re safe and realistic for YOUR body.' },
  { icon: TrendingUp, color: '#FFFF00', label: 'FUTURE PATHS', desc: 'Simulate 3 health futures — aggressive, balanced, sustainable.' },
  { icon: Apple, color: '#FF6600', label: 'NUTRITION AI', desc: 'Personalised meal plans based on your deficiencies and health goals.' },
  { icon: MessageSquare, color: '#AA00FF', label: 'AI CHAT', desc: 'Ask anything about your health. Get instant Gemini-powered answers.' },
  { icon: Trophy, color: '#00FFFF', label: 'LEADERBOARD', desc: 'Compare health scores with friends. Compete to be the healthiest.' },
  { icon: Shield, color: '#00FF88', label: 'SECURE', desc: 'Firebase auth. End-to-end encrypted reports. Your data stays yours.' },
];

const stats = [
  { value: '50K+', label: 'Reports Analyzed', color: '#00FF88' },
  { value: '92%', label: 'Prediction Accuracy', color: '#00FFFF' },
  { value: '24/7', label: 'AI Available', color: '#FF00FF' },
  { value: '80%', label: 'Goal Success Rate', color: '#FFFF00' },
];

export default function LandingPage() {
  const [typedTitle, setTypedTitle] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [glitchActive, setGlitchActive] = useState(false);
  const [selectedPath, setSelectedPath] = useState<number | null>(1);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTypedTitle(TITLE_CHARS.slice(0, i + 1));
      i++;
      if (i >= TITLE_CHARS.length) clearInterval(t);
    }, 80);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setShowCursor(c => !c), 500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 150);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] cyber-grid overflow-x-hidden">
      {/* === NAVBAR === */}
      <nav className="fixed top-0 w-full z-50 border-b border-[#2A2A4A] bg-[#0A0A0F]/90 backdrop-blur-md">
        <div className="h-[2px] bg-gradient-to-r from-transparent via-[#00FF88] to-transparent" />
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#00FF88] animate-pulse" />
            <span className="font-pixel text-[10px] text-[#00FF88] tracking-widest">VITAL<span className="text-[#00FFFF]">PATH</span></span>
            <span className="font-pixel text-[8px] text-[#FF00FF]">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6 font-pixel text-[8px] text-[#6868AA]">
            <a href="#features" className="hover:text-[#00FF88] transition-colors">FEATURES</a>
            <a href="#how" className="hover:text-[#00FF88] transition-colors">HOW IT WORKS</a>
            <a href="#paths" className="hover:text-[#00FF88] transition-colors">HEALTH PATHS</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-retro text-[9px] py-2 px-3">LOGIN</Link>
            <Link href="/register" className="btn-retro-filled text-[9px] py-2 px-3">PLAY NOW</Link>
          </div>
        </div>
      </nav>

      {/* === HERO === */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-8 bg-[#00FF88]" />
              <span className="font-pixel text-[8px] text-[#00FF88] tracking-widest">ArcNight 2026 — HealthTech</span>
              <div className="h-[1px] w-8 bg-[#00FF88]" />
            </div>

            {/* Main Title */}
            <h1 className={`font-pixel text-2xl md:text-3xl lg:text-4xl mb-4 leading-tight ${glitchActive ? 'animate-glitch' : ''}`}>
              <span className="text-[#00FF88] neon-text-green">{typedTitle.slice(0, 9)}</span>
              <span className="text-[#00FFFF]">{typedTitle.slice(9)}</span>
              {showCursor && typedTitle.length < TITLE_CHARS.length && (
                <span className="text-[#00FF88]">█</span>
              )}
            </h1>

            <div className="border-l-2 border-[#FF00FF] pl-4 mb-8">
              <p className="font-mono text-[#C8C8FF] text-base leading-relaxed">
                Upload your medical reports. Let AI validate your health goals.
                Discover your optimal future health path.
              </p>
              <p className="font-mono text-[#6868AA] text-sm mt-2">
                Powered by <span className="text-[#00FFFF]">Google Gemini</span> · Built for ArcNight 2026
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/register" className="btn-retro-filled font-pixel text-[10px] py-3 px-6 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                START GAME
              </Link>
              <Link href="/dashboard" className="btn-retro font-pixel text-[10px] py-3 px-6 flex items-center gap-2">
                VIEW DEMO
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              {stats.map(({ value, label, color }) => (
                <div key={label} className="text-center border border-[#2A2A4A] p-3 bg-[#1A1A2E]/50">
                  <div className="font-display font-black text-xl" style={{ color, textShadow: `0 0 10px ${color}` }}>
                    {value}
                  </div>
                  <div className="font-pixel text-[6px] text-[#6868AA] mt-1 leading-relaxed">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Mock Dashboard */}
          <div className="relative">
            <div className="relative border border-[#00FF88]/30 bg-[#1A1A2E] p-6 shadow-[0_0_40px_rgba(0,255,136,0.1)]">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#00FF88]" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#00FF88]" />

              {/* Title bar */}
              <div className="flex items-center gap-2 mb-6 border-b border-[#2A2A4A] pb-4">
                <Activity className="w-4 h-4 text-[#00FF88]" />
                <span className="font-pixel text-[8px] text-[#00FF88]">HEALTH.MATRIX</span>
                <div className="ml-auto flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF0044]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFFF00]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00FF88]" />
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center gap-6 mb-6">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="absolute" width="96" height="96">
                    <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(0,255,136,0.1)" strokeWidth="8" />
                    <circle cx="48" cy="48" r="40" fill="none" stroke="#00FF88" strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * 0.26}`}
                      strokeLinecap="round"
                      transform="rotate(-90 48 48)"
                      style={{ filter: 'drop-shadow(0 0 6px #00FF88)' }}
                    />
                  </svg>
                  <div className="text-center z-10">
                    <div className="font-display font-black text-2xl text-[#00FF88]" style={{ textShadow: '0 0 10px #00FF88' }}>74</div>
                    <div className="font-pixel text-[6px] text-[#6868AA]">/100</div>
                  </div>
                </div>
                <div>
                  <div className="font-pixel text-[8px] text-[#FFFF00] mb-1">MODERATE</div>
                  <div className="font-mono text-xs text-[#C8C8FF]">Room to improve</div>
                  <div className="font-mono text-[10px] text-[#6868AA] mt-1">↑ Haemoglobin & Vit D low</div>
                </div>
              </div>

              {/* Health bars */}
              {[
                { label: 'Haemoglobin', pct: 55, color: '#FF6600', val: '11.2' },
                { label: 'Vitamin D', pct: 40, color: '#FF0044', val: '18 ng' },
                { label: 'Blood Sugar', pct: 82, color: '#00FF88', val: '92 mg' },
                { label: 'Cholesterol', pct: 75, color: '#00FFFF', val: '182' },
              ].map(({ label, pct, color, val }) => (
                <div key={label} className="mb-3">
                  <div className="flex justify-between font-mono text-[10px] mb-1">
                    <span className="text-[#C8C8FF]">{label}</span>
                    <span style={{ color }}>{val}</span>
                  </div>
                  <div className="h-2 bg-[#0A0A0F] border border-[#2A2A4A] overflow-hidden">
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: color,
                        boxShadow: `0 0 4px ${color}`,
                        backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, transparent 1px, transparent 6px)',
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* Friends row */}
              <div className="mt-4 pt-4 border-t border-[#2A2A4A]">
                <div className="font-pixel text-[7px] text-[#6868AA] mb-2">FRIENDS LEADERBOARD</div>
                <div className="flex gap-3">
                  {[
                    { name: 'YOU', score: 74, color: '#00FF88' },
                    { name: 'ARJ', score: 88, color: '#00FFFF' },
                    { name: 'PRI', score: 66, color: '#FFFF00' },
                    { name: 'RAH', score: 71, color: '#FF00FF' },
                  ].map(({ name, score, color }) => (
                    <div key={name} className="text-center">
                      <div className="w-9 h-9 border flex items-center justify-center mb-1 font-pixel text-[8px]"
                        style={{ borderColor: `${color}44`, color, backgroundColor: `${color}11` }}>
                        {name}
                      </div>
                      <div className="font-display font-bold text-xs" style={{ color }}>{score}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating labels */}
            <div className="absolute -right-4 top-1/4 border border-[#00FFFF]/40 bg-[#1A1A2E] px-3 py-2 text-center hidden lg:block">
              <div className="font-pixel text-[7px] text-[#00FFFF]">GEMINI AI</div>
              <div className="font-pixel text-[7px] text-[#6868AA]">POWERED</div>
            </div>
            <div className="absolute -left-4 bottom-1/4 border border-[#FF00FF]/40 bg-[#1A1A2E] px-3 py-2 text-center hidden lg:block">
              <div className="font-pixel text-[7px] text-[#FF00FF]">FIREBASE</div>
              <div className="font-pixel text-[7px] text-[#6868AA]">SECURE</div>
            </div>
          </div>
        </div>
      </section>

      {/* === FEATURES === */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="font-pixel text-[8px] text-[#6868AA] mb-3 tracking-widest">POWER-UPS UNLOCKED</div>
            <h2 className="font-pixel text-xl text-[#00FF88] neon-text-green">CORE FEATURES</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, color, label, desc }) => (
              <div
                key={label}
                className="group border border-[#2A2A4A] bg-[#1A1A2E] p-5 hover:border-current transition-all relative overflow-hidden cursor-pointer"
                style={{ '--hover-color': color } as React.CSSProperties}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `radial-gradient(circle at top left, ${color}08, transparent)` }} />

                <div className="mb-3 w-10 h-10 border flex items-center justify-center"
                  style={{ borderColor: `${color}44`, backgroundColor: `${color}11` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>

                <div className="font-pixel text-[9px] mb-2" style={{ color }}>
                  {label}
                </div>
                <p className="font-mono text-xs text-[#6868AA] leading-relaxed">{desc}</p>

                <div className="mt-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="font-pixel text-[7px]" style={{ color }}>UNLOCK</span>
                  <ChevronRight className="w-3 h-3" style={{ color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section id="how" className="py-20 px-6 bg-[#12121A]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="font-pixel text-[8px] text-[#6868AA] mb-3 tracking-widest">GAME INSTRUCTIONS</div>
            <h2 className="font-pixel text-xl text-[#00FFFF] neon-text-cyan">HOW TO PLAY</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'REGISTER', desc: 'Create your player profile with Firebase auth.', color: '#00FF88', icon: '🎮' },
              { step: '02', title: 'UPLOAD REPORT', desc: 'Upload your medical reports. PDF or image.', color: '#00FFFF', icon: '📄' },
              { step: '03', title: 'AI ANALYSIS', desc: 'Gemini AI reads your report and generates vital score.', color: '#FF00FF', icon: '🤖' },
              { step: '04', title: 'GET GUIDANCE', desc: 'Validate goals, get nutrition plans and future paths.', color: '#FFFF00', icon: '🏆' },
            ].map(({ step, title, desc, color, icon }) => (
              <div key={step} className="relative text-center">
                <div className="w-16 h-16 border-2 mx-auto mb-4 flex items-center justify-center text-2xl relative"
                  style={{ borderColor: color, boxShadow: `0 0 15px ${color}44` }}>
                  {icon}
                  <div className="absolute -top-3 -right-3 font-pixel text-[8px] px-2 py-0.5"
                    style={{ backgroundColor: color, color: '#0A0A0F' }}>
                    {step}
                  </div>
                </div>
                <div className="font-pixel text-[9px] mb-2" style={{ color }}>{title}</div>
                <p className="font-mono text-xs text-[#6868AA]">{desc}</p>

                {/* Arrow connector */}
                {step !== '04' && (
                  <div className="hidden md:block absolute top-8 -right-3 font-pixel text-[#2A2A4A] text-lg">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === HEALTH PATHS === */}
      <section id="paths" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="font-pixel text-[8px] text-[#6868AA] mb-3 tracking-widest">CHOOSE YOUR PATH</div>
            <h2 className="font-pixel text-xl text-[#FF00FF] neon-text-pink">FUTURE HEALTH PATHS</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                id: 0,
                icon: '🔥',
                name: 'AGGRESSIVE',
                color: '#FF0044',
                risk: 'HIGH RISK',
                weeks: '6 WEEKS',
                desc: 'Maximum results in minimum time. Not recommended without medical supervision.',
                stats: [{ l: 'Speed', v: 95 }, { l: 'Safety', v: 30 }, { l: 'Sustain', v: 20 }],
              },
              {
                id: 1,
                icon: '⚖️',
                name: 'BALANCED',
                color: '#00FF88',
                risk: 'LOW RISK',
                weeks: '10 WEEKS',
                desc: 'AI recommended. Healthy progress with manageable lifestyle changes.',
                stats: [{ l: 'Speed', v: 65 }, { l: 'Safety', v: 85 }, { l: 'Sustain', v: 80 }],
              },
              {
                id: 2,
                icon: '🌱',
                name: 'SUSTAINABLE',
                color: '#00FFFF',
                risk: 'VERY LOW RISK',
                weeks: '16 WEEKS',
                desc: 'Long-term lifestyle transformation. Permanent, healthy habits.',
                stats: [{ l: 'Speed', v: 35 }, { l: 'Safety', v: 95 }, { l: 'Sustain', v: 98 }],
              },
            ].map(({ id, icon, name, color, risk, weeks, desc, stats }) => (
              <div
                key={id}
                className={`border p-6 cursor-pointer transition-all relative ${selectedPath === id ? 'shadow-lg' : 'border-[#2A2A4A] bg-[#1A1A2E]'}`}
                style={selectedPath === id ? {
                  borderColor: color,
                  backgroundColor: `${color}08`,
                  boxShadow: `0 0 20px ${color}22`,
                } : {}}
                onClick={() => setSelectedPath(id)}
              >
                {selectedPath === id && (
                  <div className="absolute top-3 right-3 font-pixel text-[7px] px-2 py-0.5"
                    style={{ backgroundColor: color, color: '#0A0A0F' }}>
                    SELECTED
                  </div>
                )}

                <div className="text-3xl mb-3">{icon}</div>
                <div className="font-pixel text-sm mb-1" style={{ color }}>{name}</div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-pixel text-[7px] px-2 py-0.5" style={{ color, border: `1px solid ${color}44` }}>{risk}</span>
                  <span className="font-pixel text-[7px] text-[#6868AA]">{weeks}</span>
                </div>
                <p className="font-mono text-xs text-[#6868AA] mb-4">{desc}</p>

                {stats.map(({ l, v }) => (
                  <div key={l} className="mb-2">
                    <div className="flex justify-between font-mono text-[10px] mb-0.5">
                      <span className="text-[#6868AA]">{l}</span>
                      <span style={{ color }}>{v}%</span>
                    </div>
                    <div className="h-1.5 bg-[#0A0A0F] overflow-hidden">
                      <div className="h-full" style={{ width: `${v}%`, backgroundColor: color }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PROBLEM STATS === */}
      <section className="py-20 px-6 bg-[#12121A]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { num: '70%', label: 'of people don\'t understand their own lab reports', color: '#FF6600' },
              { num: '₹2,400', label: 'average cost of a nutritionist consultation in India', color: '#FF00FF' },
              { num: '3-4 wk', label: 'wait time to see a specialist after getting results', color: '#00FFFF' },
            ].map(({ num, label, color }) => (
              <div key={num} className="text-center border border-[#2A2A4A] bg-[#1A1A2E] p-8">
                <div className="font-display font-black text-4xl mb-3" style={{ color, textShadow: `0 0 15px ${color}` }}>
                  {num}
                </div>
                <p className="font-mono text-sm text-[#6868AA]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA === */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="font-pixel text-[8px] text-[#6868AA] mb-4 tracking-widest">READY PLAYER ONE?</div>
          <h2 className="font-pixel text-2xl text-[#00FF88] neon-text-green mb-6 leading-relaxed">
            START YOUR HEALTH
            <br />
            QUEST TODAY
          </h2>
          <p className="font-mono text-[#6868AA] mb-8">
            Join thousands of players improving their health with AI-powered insights.
          </p>
          <Link href="/register" className="btn-retro-filled font-pixel text-[11px] py-4 px-10 inline-flex items-center gap-2">
            <Zap className="w-4 h-4" />
            INSERT COIN TO START
          </Link>
          <div className="mt-6 font-pixel text-[7px] text-[#2A2A4A] animate-blink">
            PRESS START ▼
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="border-t border-[#2A2A4A] py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-4 h-4 text-[#00FF88]" />
                <span className="font-pixel text-[9px] text-[#00FF88]">VITALPATH AI</span>
              </div>
              <p className="font-mono text-xs text-[#6868AA]">
                Transforming medical reports into actionable health intelligence. Built for ArcNight 2026 — Microsoft Innovations Club, VIT Chennai.
              </p>
            </div>
            <div>
              <div className="font-pixel text-[8px] text-[#6868AA] mb-3">STACK</div>
              <div className="flex flex-wrap gap-2">
                {['Next.js 14', 'Firebase', 'Gemini AI', 'Tailwind CSS', 'TypeScript'].map(t => (
                  <span key={t} className="font-mono text-xs border border-[#2A2A4A] px-2 py-0.5 text-[#6868AA]">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="font-pixel text-[8px] text-[#6868AA] mb-3">TEAM</div>
              <div className="font-pixel text-[9px] text-[#00FF88]">NAANGA NAALU PERU</div>
              <div className="font-mono text-xs text-[#6868AA] mt-1">VIT Chennai · HealthTech · 2026</div>
            </div>
          </div>
          <div className="border-t border-[#2A2A4A] pt-6 text-center font-pixel text-[7px] text-[#2A2A4A]">
            © 2026 VITALPATH AI · ARCNIGHT · VIT CHENNAI · GAME OVER? NEVER.
          </div>
        </div>
      </footer>
    </div>
  );
}
