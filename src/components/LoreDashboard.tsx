import React, { useState, useEffect } from 'react';
import { useWallet, WalletMultiButton } from './mock-wallet';
import VaultSimulator from './VaultSimulator';
import MintPage from './MintPage';
import ComingSoon from './ComingSoon';
import NFTVisualizer from './NFTVisualizer';
import GildedWardenLogo from './GildedWardenLogo';
import DiamondHandLeaderboard from './DiamondHandLeaderboard';
import { generateProceduralNFT, LedgerTransaction } from '../types';
import { Landmark, Compass, History, ArrowDown, Sparkles, HelpCircle, Flame } from 'lucide-react';

export default function LoreDashboard() {
  const { connected } = useWallet();
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState<'lore' | 'simulator' | 'mint' | 'leaderboard'>('lore');

  // Unified persistent staker balance
  const [walletBalance, setWalletBalance] = useState<number>(() => {
    const saved = localStorage.getItem('paperhand_wallet_balance');
    return saved ? parseInt(saved, 10) : 1000;
  });

  useEffect(() => {
    localStorage.setItem('paperhand_wallet_balance', walletBalance.toString());
  }, [walletBalance]);

  // Unified persistent transaction logs
  const [transactions, setTransactions] = useState<LedgerTransaction[]>(() => {
    const saved = localStorage.getItem('paperhand_transactions_ledger');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'tx_init',
        signature: 'PPenTx77a9b1c2d3e4f5',
        timestamp: Math.floor(Date.now() / 1000) - 172800,
        type: 'DEPOSIT',
        wallet: 'PPenU6g9Y3h7D...',
        amount: 500,
        details: 'Sentenced 500 $PAPER tokens to Vault Account cell.',
        status: 'SUCCESS'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('paperhand_transactions_ledger', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTx: LedgerTransaction) => {
    setTransactions(prev => [newTx, ...prev]);
  };

  // Pre-load the spectacular Warden Metadata to render as our flagship brand logo
  const wardenMetadata = generateProceduralNFT(777);

  // Track vertical viewport scroll positioning
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Golden Age Historical Lore Database
  const loreMilestones = [
    {
      era: "Q3 2020",
      title: "DeFi Summer Inception",
      detail: "Food tokens run wild, liquidity pools emerge from nothing, and gas-war coordination changes the velocity of capital forever.",
      badge: "Yield Chaos",
      glowColor: "shadow-[0_0_20px_rgba(239,68,68,0.15)] border-red-500/30"
    },
    {
      era: "Q1 2021",
      title: "The Great PFP Migration",
      detail: "Bored Apes mint for 0.08 ETH, Solana Summer begins brewing, and secondary marketplaces become the center of cultural gravity.",
      badge: "PFP Mania",
      glowColor: "shadow-[0_0_20px_rgba(6,182,212,0.15)] border-cyan-500/30"
    },
    {
      era: "Q4 2021",
      title: "The DeGods Era Begins",
      detail: "Minting out under a cloud of doubts, introducing Paperhand Taxes, Bitch Taxes, and the foundational mechanics of gamified staking vaults.",
      badge: "The Reformation",
      glowColor: "shadow-[0_0_20px_rgba(168,85,247,0.15)] border-purple-500/30"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-105 font-sans overflow-x-hidden relative">
      
      {/* Dynamic Background Parallax Grid System */}
      <div 
        className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.06),transparent_60%)] pointer-events-none transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * -0.15}px)` }}
      />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#0f0f13_1px,transparent_1px),linear-gradient(to_bottom,#0f0f13_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_40%,transparent_100%)] pointer-events-none" />

      {/* Persistent Navigation */}
      <nav className="fixed top-0 inset-x-0 bg-[#050507]/85 backdrop-blur-md border-b border-zinc-900/80 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center gap-4">
          
          {/* FLAGSHIP LOGO - RENDERING THE OFFICIAL GILDED CRYSTAL WARDEN EMBLEM */}
          <div className="flex items-center space-x-3 cursor-pointer select-none" onClick={() => setActiveTab('lore')}>
            <GildedWardenLogo size="logo" className="rounded-lg overflow-hidden shadow-lg shadow-yellow-500/20" />
            <div className="flex flex-col text-left">
              <span className="font-black tracking-widest text-xs text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-600 uppercase font-mono">
                PAPER HAND PENITENTIARY
              </span>
              <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider">Official Brand Emblem</span>
            </div>
          </div>

          {/* Navigation Links inside persistent bar */}
          <div className="hidden md:flex items-center space-x-1.5 p-1 bg-zinc-950/80 rounded-lg border border-zinc-900">
            <button 
              onClick={() => setActiveTab('lore')}
              className={`px-4 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'lore' ? 'bg-zinc-900 text-purple-400 border border-zinc-850 shadow-inner' : 'text-zinc-500 hover:text-zinc-350'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Heritage & Lore</span>
            </button>
            <button 
              onClick={() => setActiveTab('simulator')}
              className={`px-4 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'simulator' ? 'bg-zinc-900 text-purple-400 border border-zinc-850 shadow-inner' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Staking cell</span>
            </button>
            <button 
              onClick={() => setActiveTab('mint')}
              className={`px-4 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'mint' ? 'bg-zinc-900 text-purple-400 border border-zinc-850 shadow-inner' : 'text-zinc-500 hover:text-zinc-350'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
              <span>Mint Factory</span>
            </button>
            <button 
              onClick={() => setActiveTab('leaderboard')}
              className={`px-4 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'leaderboard' ? 'bg-zinc-900 text-purple-400 border border-zinc-850 shadow-inner' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
              <span>Diamond Hand Leaders</span>
            </button>
          </div>

          <WalletMultiButton className="bg-white text-black hover:bg-zinc-200 text-xs font-semibold uppercase tracking-wider rounded-md px-5 py-2" />
        </div>
      </nav>

      {/* Small screens navbar helper */}
      <div className="md:hidden fixed bottom-4 inset-x-4 bg-zinc-950/95 border border-zinc-900 py-2.5 px-3 rounded-2xl flex justify-around items-center z-50 backdrop-blur shadow-2xl">
        <button 
          onClick={() => { setActiveTab('lore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold uppercase ${activeTab === 'lore' ? 'text-purple-400' : 'text-zinc-500'}`}
        >
          <History className="w-4 h-4" />
          <span>Lore</span>
        </button>
        <button 
          onClick={() => { setActiveTab('simulator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold uppercase ${activeTab === 'simulator' ? 'text-purple-400' : 'text-zinc-500'}`}
        >
          <Compass className="w-4 h-4" />
          <span>Stake</span>
        </button>
        <button 
          onClick={() => { setActiveTab('mint'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold uppercase ${activeTab === 'mint' ? 'text-pink-400' : 'text-zinc-500'}`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Mint Factory</span>
        </button>
        <button 
          onClick={() => { setActiveTab('leaderboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold uppercase ${activeTab === 'leaderboard' ? 'text-purple-400' : 'text-zinc-500'}`}
        >
          <Flame className="w-4 h-4 text-orange-500" />
          <span>Leaders</span>
        </button>
      </div>

      {activeTab === 'lore' && (
        <div className="animate-[fadeIn_0.5s_ease-out]">
          
          {/* Section 1: Hero Container */}
          <header className="min-h-screen flex flex-col items-center justify-center pt-24 px-6 max-w-4xl mx-auto text-center relative z-10">
            <div 
              className="transition-transform duration-200 cubic-bezier(0.16, 1, 0.3, 1)"
              style={{ transform: `translateY(${scrollY * 0.15}px)`, opacity: Math.max(1 - scrollY / 600, 0) }}
            >
              <div className="relative inline-block mb-4">
                <GildedWardenLogo size="lg" className="mx-auto scale-95 hover:scale-100 transition-transform duration-500 p-2 shadow-2xl bg-black/40 rounded-3xl border border-yellow-500/10" />
                <span className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-[9px] font-black px-3 py-1.5 rounded-full border border-black uppercase tracking-wider shadow animate-bounce">
                  SACRED WARDEN
                </span>
              </div>
              
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text font-mono block">
                Solana Network Node // 1111 Verified Inmates
              </span>
              <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tighter text-white mt-4 mb-6 leading-none">
                PAPERHAND <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-purple-500 to-pink-500">PENITENTIARY</span>
              </h1>
              <p className="text-zinc-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed font-sans">
                A dynamic gamified framework honoring the foundational laws of 2021 degen culture. Diamond-hand your assets or pay the 33% systemic realignment tax.
              </p>

              {/* Action buttons inside landing view */}
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setActiveTab('simulator')}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 font-extrabold uppercase text-xs tracking-wider rounded-lg text-black font-mono shadow-[0_0_15px_rgba(234,179,8,0.25)] transition-all cursor-pointer flex items-center space-x-2"
                >
                  <Compass className="w-4 h-4 text-black" />
                  <span>Enter Staking Cell</span>
                </button>
                <button 
                  onClick={() => setActiveTab('mint')}
                  className="px-6 py-3 bg-zinc-950 border border-zinc-850 hover:bg-zinc-900 text-purple-400 font-bold uppercase text-xs tracking-wider rounded-lg transition-all cursor-pointer flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
                  <span>Mint Factory</span>
                </button>
              </div>
            </div>

            {/* Movable Floating Canvas Card Block */}
            <div 
              className="w-full max-w-md mt-16 border border-zinc-850 bg-zinc-900/10 backdrop-blur-lg p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 transform border-dashed"
              style={{ transform: `translateY(${scrollY * -0.05}px) scale(${Math.min(1 + scrollY / 3000, 1.05)})` }}
            >
              <div className="flex justify-between text-left items-center border-b border-zinc-850/80 pb-4 mb-4">
                <div>
                  <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono">Protocol Staking Status</p>
                  <h3 className="text-base font-bold text-white mt-0.5">Penitentiary Vault</h3>
                </div>
                <span className="text-xs bg-red-950/30 text-red-400 border border-red-900/40 px-2.5 py-1 rounded-full font-medium">33% Active Penalty</span>
              </div>
              <div className="text-left space-y-3 py-2 font-mono text-[11px] text-zinc-400">
                <div className="flex justify-between"><span className="text-zinc-500">Global Pool Value</span><span className="text-zinc-200 font-bold">142,509 SOL</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Warden God Multiplier</span><span className="text-yellow-400 font-medium font-bold">3.00x Pool Weight</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Maturity Cooldown</span><span className="text-zinc-300 font-bold">7 Days Locked</span></div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-900 text-center">
                <span className="text-[10px] text-zinc-650 tracking-wider block font-mono animate-pulse font-bold">scroll down to read historical logs</span>
                <ArrowDown className="w-3.5 h-3.5 text-zinc-650 mx-auto mt-1 animate-bounce" />
              </div>
            </div>
          </header>

          {/* Section 2: Historical Timeline */}
          <section id="historical-timeline" className="max-w-4xl mx-auto px-6 py-24 relative z-20">
            <div className="mb-16 text-center md:text-left">
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
                <Landmark className="text-yellow-500 w-6 h-6 animate-pulse" />
                <span>The Ledger of History</span>
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Revisiting the structural milestones that engineered our ecosystem mechanics.</p>
            </div>

            <div className="relative border-l border-zinc-800/80 pl-6 space-y-16">
              {loreMilestones.map((item, index) => {
                const itemOffset = 200 + index * 180;
                const isVisible = scrollY > itemOffset;

                return (
                  <div 
                    key={index} 
                    className="relative transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)"
                    style={{
                      opacity: isVisible ? 1 : 0.25,
                      transform: isVisible ? 'translateX(0px)' : 'translateX(-15px)'
                    }}
                  >
                    {/* Node Anchor Point Indicator */}
                    <div className={`absolute -left-[31px] top-1.5 h-2 w-2 rounded-full border transition-all duration-500 ${
                      isVisible 
                        ? 'bg-yellow-400 border-yellow-300 shadow-[0_0_10px_rgba(234,179,8,0.6)]' 
                        : 'bg-zinc-900 border-zinc-700'
                    }`} />
                    
                    <div className={`bg-zinc-950/60 border border-zinc-900 hover:border-zinc-805 hover:bg-zinc-900/20 p-6 rounded-2xl transition-all duration-300 ${item.glowColor}`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-mono text-yellow-400 font-bold">{item.era}</span>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-[#eaeaea] bg-zinc-900 border border-zinc-850 px-2.5 py-0.5 rounded">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-20 p-6 bg-zinc-950 border border-zinc-900 rounded-2xl text-center space-y-4 max-w-2xl mx-auto">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-widest block font-mono">Verified Solana Deployment Standard</span>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Our smart contracts hold total program security. Users maintain full self-custody of their digital cell accounts. We stand to protect the community.
              </p>
              <button 
                onClick={() => {
                  setActiveTab('simulator');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded text-xs font-bold font-mono uppercase tracking-wider text-yellow-400 cursor-pointer"
              >
                Access Active Staking Cell Now
              </button>
            </div>
          </section>

        </div>
      )}

      {/* Embedded dApp Suite Tab view layouts */}
      <div className="max-w-7xl mx-auto px-6 pb-24 pt-28">
        {activeTab === 'simulator' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <div className="mb-6">
              <h1 className="text-2xl font-black text-white uppercase tracking-widest font-mono">
                ⚡ ACTIVE VAULT CELL SIMULATOR
              </h1>
              <p className="text-xs text-zinc-500 mt-1 font-mono">
                Interact with the Solana program in real-time. Stake token liquidity and equip inmate attributes to amplify rewards.
              </p>
            </div>
            <VaultSimulator 
              walletBalance={walletBalance} 
              setWalletBalance={setWalletBalance} 
              transactions={transactions}
              setTransactions={setTransactions}
            />
          </div>
        )}

        {/* MINT REPLACEMENT PAGE */}
        {activeTab === 'mint' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <div className="mb-6">
              <h2 className="text-[10px] text-pink-500 font-bold uppercase tracking-widest block mb-1">
                E ecosystem Expansion Suite
              </h2>
              <h1 className="text-2xl font-black text-white uppercase tracking-widest font-mono">
                🔮 MINT FACTORY (METAPLEX CANDY MACHINE)
              </h1>
              <p className="text-xs text-zinc-500 mt-1 font-mono">
                Consume generated $PAPER tokens from staking to mint high-multiplier inmate NFTs directly to your self-custody wallet!
              </p>
            </div>
            <MintPage 
              onAddTransaction={handleAddTransaction}
              walletBalance={walletBalance}
              setWalletBalance={setWalletBalance}
            />
          </div>
        )}

        {/* DIAMOND HAND LEADERS BOARD */}
        {activeTab === 'leaderboard' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <div className="mb-6">
              <h2 className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest block mb-1">
                Elite Protocol Whitelist
              </h2>
              <h1 className="text-2xl font-black text-white uppercase tracking-widest font-mono">
                🏆 DIAMOND HAND LEADERS
              </h1>
              <p className="text-xs text-zinc-500 mt-1 font-mono">
                Observe active custody ranks and watch real-time systemic realignments of panic-unstaking stakers interactively!
              </p>
            </div>
            <DiamondHandLeaderboard />
          </div>
        )}
      </div>

      {/* Aesthetic Footer Block */}
      <footer className="pt-12 pb-24 border-t border-zinc-950 text-center max-w-3xl mx-auto space-y-4">
        <div className="flex justify-center space-x-2">
          <span className="bg-zinc-950 border border-zinc-900 text-zinc-600 font-mono text-[9px] px-2.5 py-1 rounded">Solana Anchor 0.29.0</span>
          <span className="bg-zinc-950 border border-zinc-900 text-zinc-600 font-mono text-[9px] px-2.5 py-1 rounded">Metaplex Metadata Standards</span>
          <span className="bg-zinc-950 border border-zinc-900 text-zinc-600 font-mono text-[9px] px-2.5 py-1 rounded">React 19 & Vite</span>
        </div>
        <p className="text-[10px] text-zinc-700 font-mono tracking-widest uppercase">
          PAPERHAND PENITENTIARY • SIMULATED DEPLOYMENT ON SOLANA DEVNET • BY LEVEL_UP_RUST
        </p>
      </footer>

    </div>
  );
}
