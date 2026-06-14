'use client';

import { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import { MessageSquare, Send, Zap, Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const SUGGESTIONS = [
  '🩸 What does low haemoglobin mean for me?',
  '🥗 What foods should I eat to boost iron?',
  '💊 How much Vitamin D do I need daily?',
  '🎯 Is my goal of losing 5kg in 6 weeks safe?',
  '😴 Why do I feel tired all the time?',
  '❤️ How can I improve my heart health?',
];

const INITIAL_MESSAGE: Message = {
  id: '0',
  role: 'ai',
  content: `⚡ **VitalPath AI Online!**\n\nI'm your personal health intelligence system, powered by Google Gemini. I can help you:\n\n- 📋 Understand your medical report results\n- 🎯 Validate if your health goals are achievable\n- 🥗 Get personalized nutrition advice\n- 💪 Learn about safe exercise for your condition\n- 🏥 Know when to see a doctor\n\n_Ask me anything about your health. I'm ready, player!_`,
  timestamp: new Date(),
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          context: 'User has iron deficiency, low Vitamin D, normal blood sugar. Vital score: 74/100.',
        }),
      });
      const data = await res.json();
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: data.response || 'No response received.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      toast.error('AI response failed — check GEMINI_API_KEY');
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: '⚠️ Connection error. Please check your Gemini API key in `.env.local`.',
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter flex flex-col h-[calc(100vh-80px)]">
      {/* Header */}
      <div className="flex-shrink-0 mb-4">
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">COMMUNICATION CHANNEL</div>
        <div className="flex items-center justify-between">
          <h1 className="font-pixel text-sm text-[#AA00FF]" style={{ textShadow: '0 0 10px #AA00FF' }}>AI HEALTH CHAT</h1>
          <div className="flex items-center gap-2 font-pixel text-[8px]">
            <div className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" />
            <span className="text-[#00FF88]">GEMINI ONLINE</span>
          </div>
        </div>
      </div>

      {/* Chat container */}
      <div className="flex-1 flex flex-col border border-[#2A2A4A] bg-[#1A1A2E] overflow-hidden relative">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#AA00FF]" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#AA00FF]" />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-8 h-8 border flex items-center justify-center ${
                  msg.role === 'ai' ? 'border-[#AA00FF]/40 bg-[#AA00FF]/10' : 'border-[#00FF88]/40 bg-[#00FF88]/10'
                }`}
              >
                {msg.role === 'ai' ? (
                  <Bot className="w-4 h-4 text-[#AA00FF]" />
                ) : (
                  <User className="w-4 h-4 text-[#00FF88]" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-[80%] border p-3 relative ${
                  msg.role === 'ai'
                    ? 'border-[#AA00FF]/30 bg-[#AA00FF]/5'
                    : 'border-[#00FF88]/30 bg-[#00FF88]/5'
                }`}
              >
                <div className="font-mono text-xs text-[#C8C8FF] leading-relaxed prose prose-sm max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
                <div className="font-pixel text-[6px] text-[#2A2A4A] mt-1">
                  {msg.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 border border-[#AA00FF]/40 bg-[#AA00FF]/10 flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#AA00FF]" />
              </div>
              <div className="border border-[#AA00FF]/30 bg-[#AA00FF]/5 p-3">
                <div className="flex gap-1 items-center">
                  <div className="font-pixel text-[8px] text-[#AA00FF]">THINKING</div>
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 bg-[#AA00FF] rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="flex-shrink-0 p-3 border-t border-[#2A2A4A]">
            <div className="font-pixel text-[7px] text-[#6868AA] mb-2">SUGGESTED QUERIES:</div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="font-mono text-[10px] border border-[#2A2A4A] px-2 py-1 text-[#6868AA] hover:text-[#AA00FF] hover:border-[#AA00FF]/40 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="flex-shrink-0 p-4 border-t border-[#2A2A4A] flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Ask about your health..."
            className="retro-input flex-1"
            style={{ borderColor: '#AA00FF44' }}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="w-12 h-10 border-2 border-[#AA00FF] text-[#AA00FF] hover:bg-[#AA00FF] hover:text-[#0A0A0F] transition-all flex items-center justify-center disabled:opacity-40"
          >
            {loading ? <div className="retro-spinner w-4 h-4" style={{ borderTopColor: '#AA00FF', borderRightColor: '#00FF88' }} /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex-shrink-0 mt-2 font-pixel text-[6px] text-[#2A2A4A] text-center">
        AI HEALTH INFO ONLY — NOT MEDICAL ADVICE — ALWAYS CONSULT A DOCTOR
      </div>
    </div>
  );
}
