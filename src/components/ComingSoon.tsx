import React, { useState } from 'react';
import { ShieldCheck, Calendar, BellRing, Sparkles, Send, Flame, Zap, Compass } from 'lucide-react';

export default function ComingSoon() {
  const [email, setEmail] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);
  const [activeFolk, setActiveFolk] = useState<'warden' | 'convicts' | 'diamond'>('diamond');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="space-y-12 font-mono pb-12">
      
      {/* Dynamic Background Cast */}
      <div className="relative">
        
        {/* Neon Light Cast Orbs (Glassmorphism enhancer) */}
        <div className="absolute -top-12 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-12 right-1/4 w-72 h-72 bg-pink-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-6 left-1/3 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Central Glassmorphic Main block */}
        <div className="w-full max-w-4xl mx-auto border border-zinc-800/40 bg-zinc-950/40 backdrop-blur-3xl rounded-[32px] p-8 md:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] relative overflow-hidden text-center space-y-8">
          
          {/* Cyber Diagonal Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-purple-500 rounded-tl-3xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-pink-500 rounded-tr-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400 rounded-bl-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500 rounded-br-3xl pointer-events-none" />

          {/* Top Status Header */}
          <div className="inline-flex items-center space-x-2 bg-zinc-900/60 border border-zinc-800/80 px-4 py-2 rounded-full shadow-inner">
            <Flame className="w-4 h-4 text-pink-500 animate-pulse" />
            <span className="text-[10px] text-zinc-300 font-extrabold uppercase tracking-[0.2em]">
              UPCOMING EPOCH EXPANSION: REFINERY CELLS
            </span>
          </div>

          {/* Main Titles */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
              SOLITARY <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 animate-pulse">REFINERY</span>
            </h1>
            <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
              We are building the Solitary Refineries—a gamified staking module where stakers can compound their $PAPER yields directly into concentrated physical diamond attributes, bypassing penalty lock weights completely.
            </p>
          </div>

          {/* Glowing Spec features list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-3xl mx-auto pt-6">
            <div className="bg-zinc-900/10 border border-zinc-900 p-5 rounded-2xl relative space-y-2">
              <div className="w-8 h-8 rounded-lg bg-pink-950/20 border border-pink-900/30 flex items-center justify-center text-pink-400 font-bold">
                01
              </div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider">Compound Burns</h3>
              <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                Burn your accumulated $PAPER staking tokens to fuse traits and upgrade your current inmate’s tier rating from Common to Epic instantly.
              </p>
            </div>

            <div className="bg-zinc-900/10 border border-zinc-900 p-5 rounded-2xl relative space-y-2">
              <div className="w-8 h-8 rounded-lg bg-purple-950/20 border border-purple-900/30 flex items-center justify-center text-purple-400 font-bold">
                02
              </div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider">Solitary Factions</h3>
              <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                Join one of the 3 major sovereign Warden unions (Diamond Fists, Paper Escapees, or Alpha Guard) to compete for weekly Sol drops.
              </p>
            </div>

            <div className="bg-zinc-900/10 border border-zinc-900 p-5 rounded-2xl relative space-y-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-950/20 border border-cyan-900/30 flex items-center justify-center text-cyan-400 font-bold">
                03
              </div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider">Liquid Cell wrapper</h3>
              <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                Unlock cell accounts through wrapped synthetic tokens, allowing users to auction their active stake on external markets safely.
              </p>
            </div>
          </div>

          {/* Dynamic Interactive Alpha Selector */}
          <div className="bg-zinc-900/20 border border-zinc-900 rounded-3xl p-6 text-left max-w-3xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900 pb-3 gap-3">
              <span className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>Simulate Warden Refinery factions:</span>
              </span>
              <div className="flex bg-zinc-950/80 border border-zinc-900 rounded-lg p-1">
                <button 
                  type="button"
                  onClick={() => setActiveFolk('diamond')}
                  className={`px-3 py-1 text-[10px] uppercase font-bold rounded cursor-pointer ${activeFolk === 'diamond' ? 'bg-zinc-900 text-purple-400' : 'text-zinc-500'}`}
                >
                  Diamond Hands
                </button>
                <button 
                  type="button"
                  onClick={() => setActiveFolk('warden')}
                  className={`px-3 py-1 text-[10px] uppercase font-bold rounded cursor-pointer ${activeFolk === 'warden' ? 'bg-zinc-900 text-purple-400' : 'text-zinc-500'}`}
                >
                  Warden Guard
                </button>
                <button 
                  type="button"
                  onClick={() => setActiveFolk('convicts')}
                  className={`px-3 py-1 text-[10px] uppercase font-bold rounded cursor-pointer ${activeFolk === 'convicts' ? 'bg-zinc-900 text-purple-400' : 'text-zinc-500'}`}
                >
                  Paper hand Rebels
                </button>
              </div>
            </div>

            <div className="text-xs text-zinc-400 leading-relaxed font-sans min-h-[50px] transition-all">
              {activeFolk === 'diamond' && (
                <p>
                  💎 <b>Diamond Hands Guild:</b> Hold your primary stakes for over 30 days without claims to unlock special holographic foil attributes. Multipliers scale dynamically up to <span className="text-purple-400 font-mono font-bold">4.20x weight</span>.
                </p>
              )}
              {activeFolk === 'warden' && (
                <p>
                  👮 <b>The Warden’s Guard:</b> Enforce early exit taxes and capture an amplified <span className="text-yellow-400 font-mono font-bold">8% tax cut</span> distributed directly to Guard contract owners whenever cowardice is detected and triggered.
                </p>
              )}
              {activeFolk === 'convicts' && (
                <p>
                  🏃 <b>The Paperhand Rebel Syndicate:</b> Break out of jail early with minimized exit fees (reduced from 33% to 20%) by consuming custom-minted "Bribe Pass" keys inside the Solitary Refinery.
                </p>
              )}
            </div>
          </div>

          {/* Waitlist call or success state */}
          <div className="pt-6 max-w-md mx-auto space-y-4">
            {subscribed ? (
              <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-2xl flex items-center justify-center space-x-2 animate-[fadeIn_0.5s_ease-out]">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-emerald-400 text-xs font-bold">
                  CREDS AUTHENTICATED. WAITING FOR COMMITS...
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter developer / staker email"
                  className="flex-1 bg-zinc-900 border border-zinc-850 outline-none focus:border-purple-500 px-4 py-3 text-xs text-zinc-100 rounded-xl"
                />
                <button
                  type="submit"
                  className="bg-transparent text-white border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 px-6 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer flex justify-center items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Join Waitlist</span>
                </button>
              </form>
            )}
            <div className="flex justify-center items-center space-x-2 text-[10px] text-zinc-600 font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>Target Refinery Launch Epoch: Q3 2026 // Rust Version 1.78</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
