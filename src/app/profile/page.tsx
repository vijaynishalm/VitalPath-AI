'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';
import { User, Edit3, Save, Activity, Calendar, Award, Zap } from 'lucide-react';
import VitalScoreRing from '@/components/VitalScoreRing';

const REPORTS_HISTORY = [
  { date: 'Jun 2026', score: 74, label: 'Blood + Vitamin Panel', status: 'moderate' },
  { date: 'Mar 2026', score: 68, label: 'Complete Blood Count', status: 'low' },
  { date: 'Jan 2026', score: 62, label: 'Lipid Profile + CBC', status: 'low' },
];

const BADGES = [
  { name: 'FIRST SCAN', icon: '🔬', desc: 'Uploaded first report', earned: true },
  { name: 'GOAL SETTER', icon: '🎯', desc: 'Set first health goal', earned: true },
  { name: 'WEEK STREAK', icon: '🔥', desc: '7-day check-in streak', earned: false },
  { name: 'SCORE 80+', icon: '⭐', desc: 'Reach vital score 80', earned: false },
  { name: 'NUTRITION PRO', icon: '🥗', desc: 'Follow plan for 2 weeks', earned: false },
  { name: 'HEALTH LEGEND', icon: '👑', desc: 'Reach vital score 90', earned: false },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || 'Player One');
  const [age, setAge] = useState('22');
  const [weight, setWeight] = useState('68');
  const [height, setHeight] = useState('170');
  const [gender, setGender] = useState('Male');

  const handleSave = () => {
    setEditing(false);
    toast.success('PROFILE UPDATED ✓');
  };

  return (
    <div className="page-enter space-y-6">
      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">PLAYER PROFILE</div>
        <h1 className="font-pixel text-sm text-[#00FFFF] neon-text-cyan">MY PROFILE</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left: profile card */}
        <div className="border border-[#00FFFF]/30 bg-[#1A1A2E] p-6 relative text-center">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00FFFF]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00FFFF]" />

          {/* Avatar */}
          <div className="w-20 h-20 border-2 border-[#00FFFF] bg-[#00FFFF]/10 flex items-center justify-center mx-auto mb-4">
            <span className="font-pixel text-2xl text-[#00FFFF]">
              {name[0]?.toUpperCase() || 'P'}
            </span>
          </div>

          <div className="font-pixel text-sm text-[#00FFFF] mb-1">{name}</div>
          <div className="font-mono text-xs text-[#6868AA] mb-4">{user?.email || 'player@vitalpath.ai'}</div>

          <VitalScoreRing score={74} size={120} label="CURRENT SCORE" />

          <div className="mt-4 space-y-2 text-left">
            {[
              { label: 'Reports', value: '3', color: '#00FFFF' },
              { label: 'Goals Active', value: '2', color: '#00FF88' },
              { label: 'Streak', value: '3 days', color: '#FFFF00' },
              { label: 'Rank', value: '#4 Global', color: '#FF00FF' },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex justify-between border-b border-[#2A2A4A] pb-1">
                <span className="font-mono text-xs text-[#6868AA]">{label}</span>
                <span className="font-mono text-xs" style={{ color }}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: edit info */}
        <div className="md:col-span-2 space-y-4">
          <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-pixel text-[8px] text-[#00FFFF] flex items-center gap-2">
                <User className="w-3 h-3" /> HEALTH PROFILE
              </div>
              <button
                onClick={() => editing ? handleSave() : setEditing(true)}
                className="font-pixel text-[8px] flex items-center gap-1 text-[#00FFFF] hover:text-[#00FF88] transition-colors"
              >
                {editing ? <><Save className="w-3 h-3" /> SAVE</> : <><Edit3 className="w-3 h-3" /> EDIT</>}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'PLAYER NAME', value: name, setter: setName, type: 'text' },
                { label: 'AGE', value: age, setter: setAge, type: 'number' },
                { label: 'WEIGHT (kg)', value: weight, setter: setWeight, type: 'number' },
                { label: 'HEIGHT (cm)', value: height, setter: setHeight, type: 'number' },
              ].map(({ label, value, setter, type }) => (
                <div key={label}>
                  <label className="font-pixel text-[7px] text-[#6868AA] mb-1 block">{label}</label>
                  {editing ? (
                    <input type={type} value={value} onChange={e => setter(e.target.value)}
                      className="retro-input text-sm" style={{ borderColor: '#00FFFF44' }} />
                  ) : (
                    <div className="font-mono text-sm text-[#C8C8FF] border border-[#2A2A4A] px-3 py-2">{value}</div>
                  )}
                </div>
              ))}
              <div>
                <label className="font-pixel text-[7px] text-[#6868AA] mb-1 block">GENDER</label>
                {editing ? (
                  <select value={gender} onChange={e => setGender(e.target.value)} className="retro-input text-sm" style={{ borderColor: '#00FFFF44' }}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                ) : (
                  <div className="font-mono text-sm text-[#C8C8FF] border border-[#2A2A4A] px-3 py-2">{gender}</div>
                )}
              </div>
              <div>
                <label className="font-pixel text-[7px] text-[#6868AA] mb-1 block">BMI</label>
                <div className="font-mono text-sm text-[#FFFF00] border border-[#2A2A4A] px-3 py-2">
                  {(parseFloat(weight) / Math.pow(parseFloat(height) / 100, 2)).toFixed(1)} (Normal)
                </div>
              </div>
            </div>
          </div>

          {/* Report history */}
          <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-5">
            <div className="font-pixel text-[8px] text-[#FF00FF] mb-3 flex items-center gap-2">
              <Activity className="w-3 h-3" /> REPORT HISTORY
            </div>
            <div className="space-y-2">
              {REPORTS_HISTORY.map((r, i) => (
                <div key={i} className="flex items-center gap-3 border border-[#2A2A4A] p-3">
                  <Calendar className="w-4 h-4 text-[#6868AA] flex-shrink-0" />
                  <div className="flex-1">
                    <div className="font-mono text-xs text-[#C8C8FF]">{r.label}</div>
                    <div className="font-pixel text-[7px] text-[#6868AA]">{r.date}</div>
                  </div>
                  <div className="font-display font-black text-lg" style={{ color: r.score >= 80 ? '#00FF88' : r.score >= 60 ? '#FFFF00' : '#FF6600' }}>
                    {r.score}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
        <div className="font-pixel text-[8px] text-[#FFFF00] mb-4 flex items-center gap-2">
          <Award className="w-3 h-3" /> ACHIEVEMENTS
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {BADGES.map(({ name, icon, desc, earned }) => (
            <div
              key={name}
              className={`text-center p-3 border transition-all ${
                earned ? 'border-[#FFFF00]/40 bg-[#FFFF00]/5' : 'border-[#2A2A4A] opacity-40 grayscale'
              }`}
            >
              <div className="text-2xl mb-1">{icon}</div>
              <div className={`font-pixel text-[6px] mb-1 ${earned ? 'text-[#FFFF00]' : 'text-[#6868AA]'}`}>{name}</div>
              <div className="font-mono text-[8px] text-[#6868AA] leading-tight">{desc}</div>
              {earned && <div className="mt-1"><Zap className="w-3 h-3 text-[#FFFF00] mx-auto" /></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
