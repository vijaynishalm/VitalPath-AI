'use client';

import { useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus, Crown, Star, Zap } from 'lucide-react';

const PLAYERS = [
  { rank: 1, name: 'Arjun K.', score: 91, change: +5, streak: 12, badge: 'LEGEND', color: '#FFFF00', avatar: 'AK', trend: 'up' },
  { rank: 2, name: 'Meera S.', score: 88, change: +3, streak: 8, badge: 'PRO', color: '#00FF88', avatar: 'MS', trend: 'up' },
  { rank: 3, name: 'Karthik R.', score: 85, change: -1, streak: 5, badge: 'PRO', color: '#00FFFF', avatar: 'KR', trend: 'down' },
  { rank: 4, name: 'You', score: 74, change: +4, streak: 3, badge: 'ACTIVE', color: '#FF00FF', avatar: 'ME', trend: 'up', isMe: true },
  { rank: 5, name: 'Priya M.', score: 71, change: 0, streak: 2, badge: 'ACTIVE', color: '#FF6600', avatar: 'PM', trend: 'flat' },
  { rank: 6, name: 'Rohan V.', score: 68, change: -2, streak: 1, badge: 'ROOKIE', color: '#6868AA', avatar: 'RV', trend: 'down' },
  { rank: 7, name: 'Sneha P.', score: 65, change: +1, streak: 4, badge: 'ACTIVE', color: '#AA00FF', avatar: 'SP', trend: 'up' },
];

const TOP3_COLORS = ['#FFFF00', '#C0C0C0', '#CD7F32'];
const TOP3_LABELS = ['🥇 CHAMPION', '🥈 RUNNER-UP', '🥉 THIRD'];
const TOP3_SIZES = ['text-5xl', 'text-4xl', 'text-3xl'];

export default function LeaderboardPage() {
  const [tab, setTab] = useState<'global' | 'friends'>('global');

  return (
    <div className="page-enter space-y-6">
      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">HIGH SCORES</div>
        <h1 className="font-pixel text-sm text-[#FFFF00] neon-text-yellow">LEADERBOARD</h1>
        <p className="font-mono text-xs text-[#6868AA] mt-1">Health score rankings — who&apos;s the healthiest player?</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1">
        {['global', 'friends'].map(t => (
          <button key={t} onClick={() => setTab(t as 'global' | 'friends')}
            className={`font-pixel text-[8px] px-4 py-2 uppercase transition-all ${tab === t ? 'bg-[#FFFF00] text-[#0A0A0F]' : 'border border-[#2A2A4A] text-[#6868AA] hover:text-[#FFFF00]'}`}>
            {t === 'global' ? '🌍 GLOBAL' : '👥 FRIENDS'}
          </button>
        ))}
      </div>

      {/* Top 3 podium */}
      <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-8">
        <div className="font-pixel text-[8px] text-[#FFFF00] text-center mb-8">TOP PLAYERS</div>
        <div className="flex items-end justify-center gap-4">
          {/* 2nd */}
          <div className="text-center">
            <div className="w-20 h-16 border-2 mx-auto mb-3 flex flex-col items-center justify-center"
              style={{ borderColor: TOP3_COLORS[1], backgroundColor: `${TOP3_COLORS[1]}11` }}>
              <div className="font-pixel text-[9px]" style={{ color: TOP3_COLORS[1] }}>{PLAYERS[1].avatar}</div>
              <div className="font-display font-black text-xl mt-1" style={{ color: TOP3_COLORS[1] }}>{PLAYERS[1].score}</div>
            </div>
            <div className="font-pixel text-[7px] text-[#6868AA]">{PLAYERS[1].name}</div>
            <div className="font-pixel text-[7px] mt-1" style={{ color: TOP3_COLORS[1] }}>{TOP3_LABELS[1]}</div>
            <div className="h-12 mt-2 bg-[#C0C0C0]/20 border-t-2 border-[#C0C0C0]" />
          </div>

          {/* 1st */}
          <div className="text-center">
            <Crown className="w-6 h-6 text-[#FFFF00] mx-auto mb-1 animate-pulse" />
            <div className="w-24 h-24 border-2 mx-auto mb-3 flex flex-col items-center justify-center relative"
              style={{ borderColor: TOP3_COLORS[0], backgroundColor: `${TOP3_COLORS[0]}11`, boxShadow: `0 0 20px ${TOP3_COLORS[0]}44` }}>
              <div className="font-pixel text-[10px]" style={{ color: TOP3_COLORS[0] }}>{PLAYERS[0].avatar}</div>
              <div className="font-display font-black text-2xl mt-1" style={{ color: TOP3_COLORS[0] }}>{PLAYERS[0].score}</div>
            </div>
            <div className="font-pixel text-[8px] text-[#C8C8FF]">{PLAYERS[0].name}</div>
            <div className="font-pixel text-[7px] mt-1" style={{ color: TOP3_COLORS[0] }}>{TOP3_LABELS[0]}</div>
            <div className="h-20 mt-2 bg-[#FFFF00]/20 border-t-2 border-[#FFFF00]" />
          </div>

          {/* 3rd */}
          <div className="text-center">
            <div className="w-20 h-16 border-2 mx-auto mb-3 flex flex-col items-center justify-center"
              style={{ borderColor: TOP3_COLORS[2], backgroundColor: `${TOP3_COLORS[2]}11` }}>
              <div className="font-pixel text-[9px]" style={{ color: TOP3_COLORS[2] }}>{PLAYERS[2].avatar}</div>
              <div className="font-display font-black text-xl mt-1" style={{ color: TOP3_COLORS[2] }}>{PLAYERS[2].score}</div>
            </div>
            <div className="font-pixel text-[7px] text-[#6868AA]">{PLAYERS[2].name}</div>
            <div className="font-pixel text-[7px] mt-1" style={{ color: TOP3_COLORS[2] }}>{TOP3_LABELS[2]}</div>
            <div className="h-8 mt-2 bg-[#CD7F32]/20 border-t-2 border-[#CD7F32]" />
          </div>
        </div>
      </div>

      {/* Full list */}
      <div className="border border-[#2A2A4A] bg-[#1A1A2E]">
        <div className="border-b border-[#2A2A4A] px-4 py-3">
          <div className="grid grid-cols-12 font-pixel text-[7px] text-[#6868AA]">
            <div className="col-span-1">RANK</div>
            <div className="col-span-4">PLAYER</div>
            <div className="col-span-2 text-center">SCORE</div>
            <div className="col-span-2 text-center">CHANGE</div>
            <div className="col-span-2 text-center">STREAK</div>
            <div className="col-span-1 text-center">BADGE</div>
          </div>
        </div>

        {PLAYERS.map((player) => (
          <div
            key={player.rank}
            className={`px-4 py-4 border-b border-[#2A2A4A] last:border-0 transition-all ${
              player.isMe ? 'bg-[#FF00FF]/5 border-l-2 border-l-[#FF00FF]' : 'hover:bg-white/[0.02]'
            }`}
          >
            <div className="grid grid-cols-12 items-center">
              {/* Rank */}
              <div className="col-span-1">
                {player.rank <= 3 ? (
                  <div className="font-display font-black text-lg" style={{ color: TOP3_COLORS[player.rank - 1] }}>
                    {['①', '②', '③'][player.rank - 1]}
                  </div>
                ) : (
                  <span className="font-pixel text-[9px] text-[#6868AA]">#{player.rank}</span>
                )}
              </div>

              {/* Player */}
              <div className="col-span-4 flex items-center gap-2">
                <div className="w-8 h-8 border flex items-center justify-center font-pixel text-[8px]"
                  style={{ borderColor: `${player.color}44`, color: player.color, backgroundColor: `${player.color}11` }}>
                  {player.avatar}
                </div>
                <div>
                  <div className="font-mono text-xs" style={{ color: player.isMe ? '#FF00FF' : '#C8C8FF' }}>
                    {player.name} {player.isMe && '← YOU'}
                  </div>
                </div>
              </div>

              {/* Score */}
              <div className="col-span-2 text-center">
                <span className="font-display font-black text-lg" style={{ color: player.color }}>{player.score}</span>
              </div>

              {/* Change */}
              <div className="col-span-2 text-center flex items-center justify-center gap-1">
                {player.trend === 'up' ? (
                  <TrendingUp className="w-3 h-3 text-[#00FF88]" />
                ) : player.trend === 'down' ? (
                  <TrendingDown className="w-3 h-3 text-[#FF0044]" />
                ) : (
                  <Minus className="w-3 h-3 text-[#6868AA]" />
                )}
                <span className={`font-pixel text-[8px] ${player.change > 0 ? 'text-[#00FF88]' : player.change < 0 ? 'text-[#FF0044]' : 'text-[#6868AA]'}`}>
                  {player.change > 0 ? `+${player.change}` : player.change}
                </span>
              </div>

              {/* Streak */}
              <div className="col-span-2 text-center flex items-center justify-center gap-1">
                <Zap className="w-3 h-3 text-[#FFFF00]" />
                <span className="font-pixel text-[8px] text-[#FFFF00]">{player.streak}d</span>
              </div>

              {/* Badge */}
              <div className="col-span-1 text-center">
                <span className="font-pixel text-[6px] px-1.5 py-0.5" style={{ color: player.color, border: `1px solid ${player.color}44` }}>
                  {player.badge}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Your stats */}
      <div className="border border-[#FF00FF]/30 bg-[#1A1A2E] p-6">
        <div className="font-pixel text-[8px] text-[#FF00FF] mb-4">YOUR STATS</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Current Rank', value: '#4', color: '#FF00FF' },
            { label: 'Your Score', value: '74', color: '#00FF88' },
            { label: 'Points to Next', value: '-3 pts', color: '#FFFF00' },
            { label: 'Monthly Gain', value: '+12', color: '#00FFFF' },
          ].map(({ label, value, color }) => (
            <div key={label} className="text-center border border-[#2A2A4A] p-3">
              <div className="font-display font-black text-2xl" style={{ color }}>{value}</div>
              <div className="font-pixel text-[7px] text-[#6868AA] mt-1">{label}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 border border-[#FFFF00]/20 bg-[#FFFF00]/5">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#FFFF00]" />
            <span className="font-pixel text-[8px] text-[#FFFF00]">Improve iron levels to score 77+ and rank up to #3!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
