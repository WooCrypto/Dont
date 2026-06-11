import React, { useState, useEffect } from 'react';
import { useWallet } from './mock-wallet';
import NFTVisualizer from './NFTVisualizer';
import { generateProceduralNFT, NFTMetadata } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Skull, 
  Flame, 
  Zap, 
  Award, 
  RefreshCw, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle,
  Coins,
  Users,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

interface LeaderRow {
  id: string;
  rank: number;
  wallet: string;
  tokenId: number;
  daysConfined: number;
  streak: number;
  allocated: number;
  multiplier: number;
  yieldShare: number;
  isGod?: boolean;
  isElite?: boolean;
  isLiquidating?: boolean;
  isGlitched?: boolean;
  stampType?: 'PAPERHAND' | 'PANIC UNSTAKE' | null;
}

const initialLeaders: LeaderRow[] = [
  {
    id: 'leader-1',
    rank: 1,
    wallet: 'PPenU6g9Y3h7Dk8M129nBvS2e4W5qR11', // matches active wallet
    tokenId: 777,
    daysConfined: 134,
    streak: 112,
    allocated: 45200,
    multiplier: 3.0,
    yieldShare: 12.45,
    isGod: true
  },
  {
    id: 'leader-2',
    rank: 2,
    wallet: 'Ab3XvA5gYmWt9Zq4p2R99sEt5U9Zq4',
    tokenId: 123,
    daysConfined: 98,
    streak: 84,
    allocated: 28900,
    multiplier: 2.0,
    yieldShare: 7.95,
    isElite: true
  },
  {
    id: 'leader-3',
    rank: 3,
    wallet: 'De6YgD8hJK12N88mB99pX2t3V5qR12',
    tokenId: 555,
    daysConfined: 76,
    streak: 70,
    allocated: 24500,
    multiplier: 2.0,
    yieldShare: 6.74,
    isElite: true
  },
  {
    id: 'leader-4',
    rank: 4,
    wallet: 'G6xFp9YtX289M4BvP39qS2e4W5qR4Yt',
    tokenId: 412,
    daysConfined: 65,
    streak: 45,
    allocated: 19800,
    multiplier: 1.5,
    yieldShare: 5.44
  },
  {
    id: 'leader-5',
    rank: 5,
    wallet: 'Cx2Hk7YtE229M4BvP69qS2e3W5qR4Yx',
    tokenId: 95,
    daysConfined: 58,
    streak: 32,
    allocated: 15400,
    multiplier: 1.25,
    yieldShare: 4.23
  },
  {
    id: 'leader-6',
    rank: 6,
    wallet: 'Fn4Pk9ZtA889M4CvN12qS5e3M4qR8Yp',
    tokenId: 310,
    daysConfined: 42,
    streak: 28,
    allocated: 12100,
    multiplier: 1.25,
    yieldShare: 3.32
  },
  {
    id: 'leader-7',
    rank: 7,
    wallet: 'Kd7Lm9YtT449P4BvR39qS1e4W5qR9Yw',
    tokenId: 29,
    daysConfined: 31,
    streak: 24,
    allocated: 9540,
    multiplier: 1.0,
    yieldShare: 2.62
  },
  {
    id: 'leader-8',
    rank: 8,
    wallet: 'Zb9Pp2YtX119M4BvP89qS3e4W3qR1Ys',
    tokenId: 13,
    daysConfined: 22,
    streak: 14,
    allocated: 6450,
    multiplier: 1.0,
    yieldShare: 1.77
  }
];

export default function DiamondHandLeaderboard() {
  const { connected, publicKey } = useWallet();
  const [leaders, setLeaders] = useState<LeaderRow[]>(initialLeaders);
  const [totalSeizures, setTotalSeizures] = useState<number>(142509.34);
  const [activeCount, setActiveCount] = useState<number>(1111);
  const [tickerAlerts, setTickerAlerts] = useState<string[]>([
    "Wallet G6x...r4Yt just forfeited 4,950 tokens to the pool.",
    "System Alert: Security Breached. Tax Penalty active at 33%.",
    "Wallet Zb9...1Ys harvested 2,100 $PAPER without early penalty bypass.",
    "Warden #777 locked additional 15,000 $PAPER to sovereign vault.",
    "Wallet Kd7...9Yw early withdraw initiated. 3,148 tokens confiscated.",
    "Wallet Cx2...4Yx penalty cooldown timer extended in cell Solitary-G."
  ]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [systemLog, setSystemLog] = useState<string>("SYSTEM STATE: INSTITUTIONAL COOLDOWN NOMINAL.");

  // Keep ticker elements rotation repeating
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerAlerts(prev => {
        const next = [...prev];
        const first = next.shift();
        if (first) next.push(first);
        return next;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Panic Unstake simulation trigger
  const triggerPanicUnstake = (rowId: string) => {
    if (isProcessing) return;
    setIsProcessing(true);

    const targetIndex = leaders.findIndex(l => l.id === rowId);
    if (targetIndex === -1) {
      setIsProcessing(false);
      return;
    }

    const targetRow = leaders[targetIndex];
    setSystemLog(`CRITICAL INITIATING COMPULSORY REALIGNMENT FOR ${targetRow.wallet.slice(0,6)}...${targetRow.wallet.slice(-4)}`);

    // Step 1: Immediately flash the row and lock into a vibrant crimson red border outline
    setLeaders(prev => prev.map(l => {
      if (l.id === rowId) {
        return { 
          ...l, 
          isLiquidating: true,
          isGlitched: true,
          stampType: Math.random() > 0.5 ? 'PAPERHAND' : 'PANIC UNSTAKE'
        };
      }
      return l;
    }));

    // Forfeit calculation: 33% systemic penalty tax
    const confiscatedTokens = Math.round(targetRow.allocated * 0.33);

    // Step 2: After 1400ms glitch & stamp, run the disintegration effect and update protocol metrics
    setTimeout(() => {
      // Hardware-accelerated CSS disintegration triggers via state deletion
      setLeaders(prev => prev.filter(l => l.id !== rowId));
      
      // Update Metrics
      setTotalSeizures(prev => parseFloat((prev + confiscatedTokens / 9).toFixed(2))); // converted proportion to SOL simulation
      setActiveCount(prev => Math.max(0, prev - 1));

      // Append new ticker alert
      const obfuscatedAddress = `${targetRow.wallet.slice(0, 4)}...${targetRow.wallet.slice(-4)}`;
      const newAlert = `Wallet ${obfuscatedAddress} just forfeited ${confiscatedTokens.toLocaleString()} tokens to the pool during panic liquidation.`;
      setTickerAlerts(prev => [newAlert, ...prev]);

      setSystemLog(`LIQUIDATION COMPLETE. ${confiscatedTokens.toLocaleString()} TOKENS CONFISCATED AND DISTRIBUTED TO DIAMOND HANDS.`);
      setIsProcessing(false);
    }, 2000);
  };

  const handleReset = () => {
    setLeaders(initialLeaders);
    setTotalSeizures(142509.34);
    setActiveCount(1111);
    setSystemLog("RESTORING INITIAL WARDEN REFINERY LEADERBOARD STATE...");
  };

  const simulateRandomPanic = () => {
    // Select a non-God, non-liquidating row to panic unstake
    const candidates = leaders.filter(l => !l.isGod && !l.isLiquidating);
    if (candidates.length === 0) {
      setSystemLog("WARNING: NO SACRIFICIAL INMATES REMAINING.");
      return;
    }
    const randomTarget = candidates[Math.floor(Math.random() * candidates.length)];
    triggerPanicUnstake(randomTarget.id);
  };

  // Compile full name or procedural metadata for small thumbnail preview
  const getProceduralInmate = (tokenId: number): NFTMetadata => {
    return generateProceduralNFT(tokenId);
  };

  return (
    <div id="diamond-hands-leaderboard-container" className="w-full bg-[#09090b] text-zinc-100 rounded-3xl border border-zinc-900/80 p-6 md:p-8 space-y-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative overflow-hidden select-none">
      
      {/* Decorative terminal scanning line & grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,24,0)_95%,rgba(239,68,68,0.03)_97%,rgba(239,68,68,0.05)_100%)] bg-[size:100%_40px] pointer-events-none animate-[scan_6s_linear_infinite]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(147,51,234,0.05),transparent_60%)] pointer-events-none" />

      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6 relative z-10">
        <div>
          <span className="text-rose-500 font-mono text-[10px] uppercase font-black tracking-[0.25em] block mb-1">
            Sovereign High-Staker Vaults
          </span>
          <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight font-mono flex items-center gap-2">
            <Flame className="w-5 h-5 text-yellow-500 animate-pulse" />
            <span>Diamond Hand Leaders</span>
          </h2>
          <p className="text-zinc-500 text-xs mt-1 font-sans">
            Tracking custody holders honoring state laws. Panic unstakers forfeit 33% tax to remaining high-yield stakers.
          </p>
        </div>

        {/* Top controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={simulateRandomPanic}
            disabled={isProcessing}
            className="px-4 py-2 bg-gradient-to-r from-red-950/45 to-rose-900/30 hover:to-red-900/50 border border-red-500/20 hover:border-red-500/50 text-red-400 disabled:text-zinc-600 disabled:border-zinc-900 font-bold uppercase text-[10px] tracking-widest rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 shadow-[0_4px_15px_rgba(239,68,68,0.1)] py-2.5"
          >
            <Skull className={`w-3.5 h-3.5 text-red-500 ${isProcessing ? 'animate-spin' : 'animate-bounce'}`} />
            <span>Trigger Panic Unstake</span>
          </button>
          
          <button
            onClick={handleReset}
            className="p-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-all cursor-pointer"
            title="Reset Board"
          >
            <RefreshCw className="w-4 h-4 text-zinc-500" />
          </button>
        </div>
      </div>

      {/* System Status Readout */}
      <div className="bg-zinc-950/80 border border-zinc-900 px-4 py-2 rounded-lg relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] text-zinc-450">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-zinc-500 uppercase">TELEMETRY SECURE:</span>
          <span className="text-zinc-300 font-bold tracking-tight">{systemLog}</span>
        </div>
        <div className="hidden sm:block text-zinc-600">
          STAKER_INDEX_V3 // ACTIVE_BAL: {leaders.length} ACCOUNT_SHARDS
        </div>
      </div>

      {/* Oversized Summary Metrics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
        
        {/* Metric 1 */}
        <div className="bg-gradient-to-br from-zinc-950 to-[#0e0e11] border border-zinc-900/80 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-red-500/10 transition-colors" />
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono block">
                Total Liquidated Seizures
              </span>
              <div className="text-2xl md:text-3xl font-black text-rose-500 font-mono tracking-tight mt-1 flex items-baseline gap-1.5">
                <span>{totalSeizures.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                <span className="text-xs text-zinc-400 font-bold">SOL</span>
              </div>
            </div>
            <div className="p-2 bg-red-950/20 border border-red-900/30 rounded-xl">
              <Coins className="w-5 h-5 text-red-400" />
            </div>
          </div>
          <div className="mt-3 flex items-center space-x-1 text-[10px] text-zinc-500 font-mono">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-emerald-500 font-bold">Accumulating</span>
            <span>from early panic unstakes (33% tax rule)</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-gradient-to-br from-zinc-950 to-[#0e0e11] border border-zinc-900/80 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-yellow-500/10 transition-colors" />
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono block">
                Active Confinement Count
              </span>
              <div className="text-2xl md:text-3xl font-black text-white font-mono tracking-tight mt-1 flex items-baseline gap-1.5">
                <span>{activeCount.toLocaleString()}</span>
                <span className="text-xs text-zinc-500 font-bold">WALLETS</span>
              </div>
            </div>
            <div className="p-2 bg-yellow-950/20 border border-yellow-900/30 rounded-xl">
              <Users className="w-5 h-5 text-yellow-500" />
            </div>
          </div>
          <div className="mt-3 flex items-center space-x-1 text-[10px] text-zinc-500 font-mono">
            <Zap className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
            <span className="text-yellow-400 font-bold">99.8% Retention Rate</span>
            <span>across all devnet inmate profiles</span>
          </div>
        </div>

      </div>

      {/* Main Leaderboard Table */}
      <div className="border border-zinc-900 bg-zinc-950/40 rounded-2xl overflow-x-auto relative z-10 shadow-2xl">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-zinc-900 text-zinc-450 text-[10px] uppercase font-bold tracking-wider font-mono bg-zinc-950/90 [letter-spacing:0.15em]">
              <th className="py-4.5 px-6 w-16 text-center">Rank</th>
              <th className="py-4.5 px-4 w-48">Wallet Address</th>
              <th className="py-4.5 px-4 w-52">Equipped Inmate</th>
              <th className="py-4.5 px-4 text-center">Days Confined</th>
              <th className="py-4.5 px-4 text-center">Lock Streak</th>
              <th className="py-4.5 px-4 text-right">Total Allocated</th>
              <th className="py-4.5 px-4 text-center">Multiplier</th>
              <th className="py-4.5 px-4 text-right">Yield Share</th>
              <th className="py-4.5 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900/60">
            <AnimatePresence initial={false}>
              {leaders.map((row) => {
                const metadata = getProceduralInmate(row.tokenId);
                const isUserWallet = connected && publicKey && publicKey.toBase58() === row.wallet;
                
                return (
                  <motion.tr
                    key={row.id}
                    layoutId={row.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                      backgroundColor: row.isLiquidating 
                        ? 'rgba(239, 68, 68, 0.08)' 
                        : isUserWallet 
                          ? 'rgba(147, 51, 234, 0.03)' 
                          : 'rgba(0,0,0,0)'
                    }}
                    exit={{ 
                      opacity: 0,
                      scale: 0.9,
                      filter: 'blur(8px)',
                      color: '#ef4444',
                      transition: { duration: 0.8, ease: "easeOut" }
                    }}
                    className={`group transition-all relative ${
                      row.isLiquidating 
                        ? 'border-2 border-red-500 shadow-[inset_0_0_20px_rgba(239,68,68,0.2)]'
                        : row.isGod || row.isElite
                          ? 'hover:bg-zinc-900/30'
                          : 'hover:bg-zinc-900/15'
                    }`}
                  >
                    
                    {/* Rank Badge Column */}
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center items-center">
                        {row.rank === 1 ? (
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-600 text-zinc-950 font-mono text-xs font-black flex items-center justify-center shadow-[0_0_10px_rgba(234,179,8,0.4)] border border-yellow-250">
                            1st
                          </div>
                        ) : row.rank === 2 ? (
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-zinc-300 via-slate-400 to-zinc-500 text-zinc-950 font-mono text-xs font-black flex items-center justify-center border border-zinc-200">
                            2nd
                          </div>
                        ) : row.rank === 3 ? (
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-600 via-orange-500 to-amber-800 text-zinc-950 font-mono text-xs font-black flex items-center justify-center border border-orange-600">
                            3rd
                          </div>
                        ) : (
                          <span className="font-mono text-xs font-bold text-zinc-500">
                            {row.rank}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Obfuscated Wallet Address */}
                    <td className="py-4 px-4 font-mono text-xs">
                      <div className="flex items-center space-x-2">
                        <span className={`transition-all duration-300 ${
                          row.isLiquidating 
                            ? 'text-red-500 font-extrabold line-through animate-pulse' 
                            : isUserWallet 
                              ? 'text-purple-400 font-bold' 
                              : 'text-zinc-300'
                        }`}>
                          {row.wallet.slice(0, 5)}...{row.wallet.slice(-4)}
                        </span>

                        {row.isGod && (
                          <span className="bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                            WARDEN
                          </span>
                        )}

                        {isUserWallet && (
                          <span className="bg-purple-500/15 text-purple-400 border border-purple-500/30 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                            YOU
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Equipped Inmate Profile Image & Metadata details */}
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3 relative">
                        
                        {/* Profile avatar with potential stamp overlay */}
                        <div className="relative w-11 h-11 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800 group-hover:border-zinc-700 transition-colors flex-shrink-0">
                          <NFTVisualizer 
                            metadata={metadata} 
                            size="logo" 
                            className="scale-110" 
                          />
                          
                          {/* PANIC UNSTAKE BADGE OVERLAY (STAMPED) */}
                          {row.isLiquidating && (
                            <div className="absolute inset-0 bg-red-950/70 backdrop-blur-[1px] flex items-center justify-center z-20">
                              <span className="text-[6px] font-black text-white bg-red-650 px-1 py-0.5 rounded tracking-tighter uppercase border border-red-400 animate-[bounce_0.2s_infinite] rotate-[-8deg] shadow-lg">
                                {row.stampType || 'PAPERHAND'}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Name & tier info */}
                        <div className="flex flex-col text-left">
                          <span className={`text-[11px] font-bold ${
                            row.isLiquidating ? 'text-red-400 font-extrabold line-through' : 'text-zinc-200'
                          }`}>
                            {row.isGod ? "The Golden Warden" : `Inmate #${row.tokenId}`}
                          </span>
                          <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-semibold flex items-center gap-1 font-mono">
                            <span className={`w-1 h-1 rounded-full ${
                              row.isGod ? 'bg-yellow-400' : 'bg-purple-500'
                            }`} />
                            {metadata.attributes.find(a => a.trait_type === 'Tier')?.value || 'Common'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Days Confined */}
                    <td className="py-4 px-4 text-center font-mono text-sm">
                      <span className={row.isLiquidating ? 'text-red-500 font-extrabold line-through' : 'text-zinc-300'}>
                        {row.daysConfined}
                      </span>
                      <span className="text-[9px] text-zinc-600 block">DAYS</span>
                    </td>

                    {/* Lock Streak */}
                    <td className="py-4 px-4 text-center font-mono text-sm">
                      <div className="flex items-center justify-center space-x-1.5">
                        <Flame className={`w-3.5 h-3.5 ${row.isLiquidating ? 'text-zinc-700' : 'text-orange-500'}`} />
                        <span className={`font-bold ${row.isLiquidating ? 'text-red-500 font-extrabold line-through text-opacity-80' : 'text-zinc-100'}`}>
                          {row.streak}
                        </span>
                      </div>
                      <span className="text-[9px] text-zinc-650 block">CHAMBER STREAK</span>
                    </td>

                    {/* Total Allocated */}
                    <td className="py-4 px-4 text-right font-mono text-sm font-semibold text-zinc-200">
                      <span className={row.isLiquidating ? 'text-red-500 line-through' : ''}>
                        {row.allocated.toLocaleString()}
                      </span>
                      <span className="text-[9px] text-zinc-500 block uppercase font-normal font-sans">PAPER</span>
                    </td>

                    {/* Reward Multiplier */}
                    <td className="py-4 px-4 text-center font-mono">
                      <span className={`px-2 py-0.5 text-[10px] rounded-full ${
                        row.isLiquidating 
                          ? 'bg-zinc-800 text-zinc-500' 
                          : row.isGod 
                            ? 'bg-yellow-450/15 text-yellow-400 border border-yellow-500/20' 
                            : 'bg-zinc-900 text-purple-400 border border-zinc-800'
                      }`}>
                        {row.multiplier.toFixed(2)}x
                      </span>
                    </td>

                    {/* Total Yield Share */}
                    <td className="py-4 px-4 text-right font-mono text-sm text-zinc-300 font-bold">
                      <span className={row.isLiquidating ? 'text-red-500 line-through' : 'text-emerald-400'}>
                        {row.yieldShare}%
                      </span>
                      <span className="text-[9px] text-zinc-500 block uppercase font-normal font-sans">POOL PORTION</span>
                    </td>

                    {/* Interactive Realignment trigger row-action */}
                    <td className="py-4 px-6 text-center font-mono">
                      {row.isGod ? (
                        <span className="text-[9px] text-zinc-600 block uppercase font-bold tracking-tight">
                          IMMUNE
                        </span>
                      ) : (
                        <button
                          onClick={() => triggerPanicUnstake(row.id)}
                          disabled={isProcessing || row.isLiquidating}
                          className={`px-3 py-1.5 rounded-md font-sans text-[8.5px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                            row.isLiquidating
                              ? 'bg-red-950 text-red-500 border border-red-500/40 animate-pulse'
                              : 'bg-zinc-950 border border-zinc-850 text-rose-500/80 hover:text-white hover:bg-rose-950/40 hover:border-red-550/30'
                          }`}
                        >
                          {row.isLiquidating ? "Wiping..." : "Sim Unstake"}
                        </button>
                      )}
                    </td>

                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Real-time execution bottom alert banner */}
      <div id="leaderboard-bottom-alert-marquee" className="border border-zinc-900 bg-black/9 overflow-hidden absolute inset-x-0 bottom-0 h-10 flex items-center z-20 select-none">
        <div className="bg-red-950/90 border-r border-zinc-900 h-full px-4 flex items-center gap-1.5 flex-shrink-0 z-30 font-mono text-[9px] font-black text-rose-500 uppercase tracking-widest">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
          <span>Recent Executions:</span>
        </div>
        <div className="w-full relative overflow-hidden flex items-center h-full">
          <div className="absolute flex whitespace-nowrap gap-12 text-[10px] font-mono font-bold text-rose-500/85 uppercase tracking-wide left-4 animate-[marquee_25s_linear_infinite]">
            {tickerAlerts.map((alert, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-650" />
                {alert}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
