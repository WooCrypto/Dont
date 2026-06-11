import React, { useState, useEffect } from 'react';
import { generateProceduralNFT, LedgerTransaction, NFTMetadata } from '../types';
import { useWallet } from './mock-wallet';
import { 
  Coins, Clock, Timer, ShieldCheck, ShieldAlert, Award, 
  ArrowUpRight, ArrowDownLeft, Plus, RefreshCw, Compass, Database, ReceiptText, ShieldX, HelpCircle
} from 'lucide-react';

interface VaultSimulatorProps {
  walletBalance: number;
  setWalletBalance: React.Dispatch<React.SetStateAction<number>>;
  transactions: LedgerTransaction[];
  setTransactions: React.Dispatch<React.SetStateAction<LedgerTransaction[]>>;
}

export default function VaultSimulator({
  walletBalance,
  setWalletBalance,
  transactions,
  setTransactions
}: VaultSimulatorProps) {
  // Solana Wallet Handshake Mock States (Recreates 2021-era WalletHandshake)
  const { connected, publicKey, connect, disconnect } = useWallet();
  const mockPublicKey = publicKey ? publicKey?.toString() : "PPenU6g9Y3h7Dk8M129nBvS2e4W5qR11";

  // Blockchain Epoc/Slot State
  const [simulatedTime, setSimulatedTime] = useState<number>(Math.floor(Date.now() / 1000)); // Current UNIX timestamp
  const [accumulatedPoolInterest, setAccumulatedPoolInterest] = useState<number>(3150); // Pool seeded with rewards
  const [totalStakedAllUsers, setTotalStakedAllUsers] = useState<number>(10000); // Seeding pool size
  
  // Staker States
  const [stakedBalance, setStakedBalance] = useState<number>(500); // Default active lock balance
  const [depositTime, setDepositTime] = useState<number>(Math.floor(Date.now() / 1000) - 2 * 24 * 3600); // Locked 2 days ago
  
  // Metaplex NFT state
  const [equippedTokenId, setEquippedTokenId] = useState<number | null>(550); // Default Epic inmate equipped
  const [customTraitDiamond, setCustomTraitDiamond] = useState<boolean>(false);
  const [ownedNftIds, setOwnedNftIds] = useState<number[]>([]);
  
  // Interactive Inputs & Triggers
  const [depositInput, setDepositInput] = useState<string>('200');
  const [showWarning, setShowWarning] = useState<boolean>(false);

  // Sync owned NFTs from wallet dynamic database in localStorage
  useEffect(() => {
    const saved = localStorage.getItem('paperhand_owned_nfts');
    if (saved) {
      setOwnedNftIds(JSON.parse(saved));
    } else {
      const defaultIds = [100, 550, 990, 777];
      localStorage.setItem('paperhand_owned_nfts', JSON.stringify(defaultIds));
      setOwnedNftIds(defaultIds);
    }
  }, []);

  // Derive equipped Metaplex NFT details
  const equippedNFT: NFTMetadata | null = equippedTokenId !== null ? generateProceduralNFT(equippedTokenId) : null;

  // Multiplier, cooldown, and penalty calculation specs
  const getSpecs = () => {
    if (customTraitDiamond) {
      return {
        multiplier: 2.0,
        penaltyPct: 33,
        tierName: 'Solid Diamond Custom',
        immune: false,
        themeColor: 'from-emerald-500 via-teal-700 to-emerald-900',
        textColor: 'text-emerald-400'
      };
    }
    if (!equippedNFT) {
      return {
        multiplier: 1.0,
        penaltyPct: 33,
        tierName: 'None (Standard Inmate)',
        immune: false,
        themeColor: 'from-zinc-800 via-zinc-900 to-black',
        textColor: 'text-zinc-400'
      };
    }

    const tierVal = equippedNFT.attributes.find(a => a.trait_type === 'Tier')?.value || 'Common';
    const multVal = parseFloat(equippedNFT.attributes.find(a => a.trait_type === 'Multiplier')?.value || '1.0');
    
    // Theme and textColor mapping for the 2021 retro vibe
    let themeColor = 'from-zinc-805 via-black to-zinc-900';
    let textColor = 'text-zinc-400';

    if (tierVal === 'Rare') {
      themeColor = 'from-blue-600/30 via-[rgba(15,15,20,0.95)] to-blue-950/20';
      textColor = 'text-blue-400';
    } else if (tierVal === 'Epic') {
      themeColor = 'from-cyan-600/30 via-[rgba(15,15,20,0.95)] to-cyan-950/20';
      textColor = 'text-cyan-400';
    } else if (tierVal === 'Legendary') {
      themeColor = 'from-purple-600/30 via-[rgba(15,15,20,0.95)] to-purple-950/20';
      textColor = 'text-purple-400';
    } else if (tierVal === 'God') {
      themeColor = 'from-yellow-600/30 via-[rgba(15,15,20,0.95)] to-yellow-950/20';
      textColor = 'text-yellow-400 animate-pulse';
    }

    return {
      multiplier: multVal,
      penaltyPct: tierVal === 'God' ? 0 : 33,
      tierName: tierVal,
      immune: tierVal === 'God',
      themeColor,
      textColor
    };
  };

  const specs = getSpecs();

  // Seconds duration setup
  const sevenDaysSeconds = 7 * 24 * 60 * 60; // 604,800
  const elapsedSeconds = depositTime > 0 ? Math.max(0, simulatedTime - depositTime) : 0;
  const isMature = specs.immune || elapsedSeconds >= sevenDaysSeconds;
  const timeLeftSeconds = Math.max(0, sevenDaysSeconds - elapsedSeconds);

  // Rewards pool calculation
  const calculateLiveReward = () => {
    if (stakedBalance === 0 || totalStakedAllUsers === 0) return 0;
    const shareOfPool = stakedBalance / (totalStakedAllUsers + stakedBalance);
    const rewardBase = accumulatedPoolInterest * shareOfPool;
    return Math.round(rewardBase * specs.multiplier);
  };

  const currentYieldEstimate = calculateLiveReward();

  // Format countdown string representing "days, hours, minutes, seconds" left
  const formatCountdown = (seconds: number) => {
    if (seconds <= 0) return "00D : 00H : 00M : 00S";
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3605);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    const pad = (num: number) => String(num).padStart(2, '0');
    return `${pad(days)}D : ${pad(hours)}H : ${pad(minutes)}M : ${pad(secs)}S`;
  };

  // Helper date-time converter
  const getSimulatedDateTimeString = (ts: number) => {
    return new Date(ts * 1000).toUTCString();
  };

  // Skip simulated slot time onwards
  const fastForwardTime = (seconds: number) => {
    setSimulatedTime(prev => {
      const target = prev + seconds;
      
      // Auto-increment reward pools representation
      const randomTaxes = Math.floor(Math.random() * 85) + 15;
      setAccumulatedPoolInterest(prevAcc => prevAcc + randomTaxes);
      return target;
    });
  };

  // Deposit Action
  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositInput);
    if (isNaN(amount) || amount <= 0) {
      alert('Must use positive deposit value.');
      return;
    }
    if (amount > walletBalance) {
      alert('Insufficient wallet balance to stake.');
      return;
    }

    setWalletBalance(prev => prev - amount);
    setStakedBalance(prev => prev + amount);
    setDepositTime(simulatedTime);
    setTotalStakedAllUsers(prev => prev + amount);

    const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
    const newTx: LedgerTransaction = {
      id: Math.random().toString(),
      signature: sig,
      timestamp: simulatedTime,
      type: 'DEPOSIT',
      wallet: mockPublicKey.slice(0, 12) + '...',
      amount: amount,
      details: `CPI: transfer Token from user_token_account to pool_vault. Amount: ${amount}. Record entry_timestamp: ${simulatedTime}`,
      status: 'SUCCESS'
    };

    setTransactions(prev => [newTx, ...prev]);
  };

  // Normal / Mature Claim withdrawal
  const handleWithdrawMature = () => {
    if (stakedBalance <= 0) {
      alert('No tokens currently staked.');
      return;
    }
    if (!isMature) {
      // Trigger warning box
      setShowWarning(true);
      return;
    }

    const payout = stakedBalance + currentYieldEstimate;
    setWalletBalance(prev => prev + payout);
    setTotalStakedAllUsers(prev => Math.max(0, prev - stakedBalance));
    setStakedBalance(0);
    setDepositTime(0);

    const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
    const newTx: LedgerTransaction = {
      id: Math.random().toString(),
      signature: sig,
      timestamp: simulatedTime,
      type: 'WITHDRAW_MATURE',
      wallet: mockPublicKey.slice(0, 12) + '...',
      amount: payout,
      details: `CPI: return locked tokens + yield multiplier payout (${currentYieldEstimate} $PAPER). Total payout: ${payout}. 0% early exit fee applied.`,
      status: 'SUCCESS'
    };

    setTransactions(prev => [newTx, ...prev]);
  };

  // Early Paperhand Withdraw Action (Triggered on cowardice warning confirm)
  const handlePanicWithdrawConfirm = () => {
    setShowWarning(false);
    if (stakedBalance <= 0) return;

    const penaltyTotal = Math.round(stakedBalance * 0.33);
    const founderCut = Math.round(stakedBalance * 0.05);
    const poolReinvest = penaltyTotal - founderCut; // 28%
    const remainingReturn = stakedBalance - penaltyTotal;

    // Adjust balances
    setWalletBalance(prev => prev + remainingReturn);
    setAccumulatedPoolInterest(prev => prev + poolReinvest);
    setTotalStakedAllUsers(prev => Math.max(0, prev - stakedBalance + poolReinvest));
    
    const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
    const newTx: LedgerTransaction = {
      id: Math.random().toString(),
      signature: sig,
      timestamp: simulatedTime,
      type: 'WITHDRAW_EARLY',
      wallet: mockPublicKey.slice(0, 12) + '...',
      amount: remainingReturn,
      penaltyApplied: penaltyTotal,
      treasuryShare: founderCut,
      poolShare: poolReinvest,
      details: `EARLY PANIC ESCAPE EXECUTION: 33% Tax Applied! User returned = ${remainingReturn} $PAPER. Founder Treasury (5%) = ${founderCut} $PAPER. Pool Hands Escrow (28% remaining) = ${poolReinvest} $PAPER reinvested into pool yields.`,
      status: 'SUCCESS'
    };

    setTransactions(prev => [newTx, ...prev]);
    setStakedBalance(0);
    setDepositTime(0);
  };

  // Changing Metaplex Equipped items
  const handleEquipNFT = (tokenId: number | null) => {
    setEquippedTokenId(tokenId);
    setCustomTraitDiamond(false);

    const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
    const newTx: LedgerTransaction = {
      id: Math.random().toString(),
      signature: sig,
      timestamp: simulatedTime,
      type: 'NFT_EQUIP',
      wallet: mockPublicKey.slice(0, 12) + '...',
      amount: 0,
      details: tokenId === null 
        ? 'Dequipped Metaplex dynamic token attributes. Yield set to baseline 1.0x share.' 
        : `Verified owner holding #${tokenId}. Equipped multiplier: ${tokenId === 777 ? '3.0' : 'dynamic attribute indexing weight'}x.`,
      status: 'SUCCESS'
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const handleToggleSolidDiamond = () => {
    setCustomTraitDiamond(prev => {
      const next = !prev;
      if (next) setEquippedTokenId(null);

      const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
      const newTx: LedgerTransaction = {
        id: Math.random().toString(),
        signature: sig,
        timestamp: simulatedTime,
        type: 'NFT_EQUIP',
        wallet: mockPublicKey.slice(0, 12) + '...',
        amount: 0,
        details: next 
          ? 'Metaplex attribute search matched: User wallet owns NFT containing "Solid Diamond" trait. Activated 2.0x Reward Scale!' 
          : 'Dequipped "Solid Diamond" NFT.',
        status: 'SUCCESS'
      };
      setTransactions(prev => [newTx, ...prev]);
      return next;
    });
  };

  // Simulated disconnect button
  const handleWalletToggle = () => {
    if (connected) {
      disconnect();
      const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
      const newTx: LedgerTransaction = {
        id: Math.random().toString(),
        signature: sig,
        timestamp: simulatedTime,
        type: 'NFT_EQUIP',
        wallet: 'Awaiting...',
        amount: 0,
        details: 'Wallet session disconnected by client request.',
        status: 'SUCCESS'
      };
      setTransactions(prev => [newTx, ...prev]);
    } else {
      connect();
    }
  };

  return (
    <div className="font-mono space-y-8">
      
      {/* Wallet Status Header Widget */}
      <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${connected ? 'bg-cyan-400 animate-pulse' : 'bg-red-500'}`} />
          <span className="text-xs uppercase font-extrabold tracking-widest text-zinc-400">
            {connected ? `Solana Chain Network (Devnet): Active Handshake` : 'Solana Network: Awaiting Identity Handshake'}
          </span>
        </div>
        <button 
          onClick={handleWalletToggle}
          className={`px-5 py-2.5 rounded font-bold uppercase text-[11px] tracking-wider transition-all border font-mono cursor-pointer ${
            connected 
              ? 'bg-zinc-900 hover:bg-zinc-850 hover:text-red-400 border-zinc-850 text-zinc-300' 
              : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-extrabold border-transparent hover:opacity-95 shadow-[0_0_15px_rgba(147,51,234,0.3)]'
          }`}
        >
          {connected ? `Disconnect Adapter (${mockPublicKey.slice(0, 6)}...)` : 'Connect Solana Wallet'}
        </button>
      </div>

      {!connected ? (
        /* Wallet Disconnected Prompt */
        <div className="border border-dashed border-zinc-850 p-16 text-center bg-zinc-950/40 rounded-3xl space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-950/20 border border-red-900/30 flex items-center justify-center mx-auto text-red-400 animate-pulse">
            <ShieldX className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-widest">Awaiting Identity Verification</h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              You must connect a Solana wallet adapter (Phantom, Solflare, etc.) or mock authenticate your credential handshake to access the penitentiary vaults.
            </p>
          </div>
          <button 
            onClick={connect}
            className="px-6 py-3.5 bg-zinc-900 border border-zinc-850 text-zinc-200 hover:bg-zinc-850 font-black uppercase text-xs tracking-wider transition-all rounded shadow-md cursor-pointer animate-pulse"
          >
            🔒 Mock Cryptographic Handshake
          </button>
        </div>
      ) : (
        /* Primary Grid Core */
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Panel 1: User's Active Vault Cell */}
          <section className="lg:col-span-8 border border-zinc-900 bg-zinc-950/80 rounded-3xl p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(147,51,234,0.03)] relative overflow-hidden space-y-6">
            
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

            {/* Top Stat Bar */}
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900/80 pb-4 mb-6 gap-3">
                <div className="space-y-1">
                  <h2 className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">
                    IMPRISONED ACCOUNT CELL KEY:
                  </h2>
                  <code className="text-zinc-500 text-[11px] font-bold block bg-zinc-90 w-fit rounded py-0.5">
                    {mockPublicKey}
                  </code>
                </div>
                
                <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider border rounded ${
                  stakedBalance > 0 
                    ? 'border-cyan-500 text-cyan-400 bg-cyan-950/20' 
                    : 'border-zinc-850 text-zinc-500 bg-zinc-900/25'
                }`}>
                  Status: {stakedBalance > 0 ? "Imprisoned (Locked)" : "No active sentence"}
                </span>
              </div>

              {/* Balances Display Board */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-2xl relative space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">SENTENCED Locked Balance</span>
                  <p className="text-3xl font-extrabold text-white tracking-tight leading-none pt-1">
                    {stakedBalance.toLocaleString()} <span className="text-xs text-zinc-400 font-normal">$PAPER</span>
                  </p>
                  <p className="text-[10px] text-zinc-500 font-sans">Principal deposited on-chain inside the vault.</p>
                </div>

                <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-2xl relative space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Sentenced Time Remaining</span>
                  <p className="text-2xl font-bold text-yellow-400 tracking-widest mt-1 animate-pulse font-mono leading-none pt-1">
                    {formatCountdown(timeLeftSeconds)}
                  </p>
                  <p className="text-[10px] text-zinc-500 font-sans">Standard regulation cooldown: 7 Days (604,800s)</p>
                </div>
              </div>

              {/* Dynamic Yield Scale */}
              {stakedBalance > 0 && (
                <div className="bg-gradient-to-r from-zinc-950 to-zinc-900/50 p-4 border border-zinc-900 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 flex items-center space-x-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
                      <span>Accrued Staking Yield Dividends</span>
                    </span>
                    <span className="text-emerald-400 font-bold tracking-wider text-sm">+{currentYieldEstimate} $PAPER</span>
                  </div>

                  <div className="text-[10px] text-zinc-500 leading-relaxed font-sans">
                    Based on your active inmate weight multiplier of <b className="text-zinc-300 font-mono">{specs.multiplier.toFixed(2)}x</b> dynamically decoded from your Metaplex account state.
                  </div>
                </div>
              )}
            </div>

            {/* Deposit Section Block in Dashboard */}
            <div className="border-t border-zinc-900/80 pt-6">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-3">
                ⚖️ Sentence additional tokens
              </span>
              <form onSubmit={handleDeposit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 flex items-center">
                  <input 
                    type="number"
                    value={depositInput}
                    onChange={(e) => setDepositInput(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-850 rounded py-3 pl-4 pr-24 text-xs font-mono text-zinc-100 outline-none focus:border-purple-500 text-sm"
                    placeholder="Enter deposit amount"
                  />
                  <div className="absolute right-4 text-zinc-500 font-mono text-[10px] uppercase font-bold tracking-wider">
                    $PAPER
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={walletBalance <= 0}
                  className="bg-transparent text-white border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 font-bold uppercase text-xs tracking-wider px-6 py-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  📥 Call deposit_tokens()
                </button>
              </form>
              <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-2">
                <span>Staker Wallet Liquidity: <b>{walletBalance} $PAPER</b></span>
                <span>Minimum lock: 7 Days</span>
              </div>
            </div>

            {/* Unstake Control Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 border-t border-zinc-900/80 pt-6 mt-4">
              <button 
                onClick={() => {
                  if (stakedBalance <= 0) {
                    alert('No tokens currently locked in your cell.');
                    return;
                  }
                  if (!isMature) {
                    setShowWarning(true);
                  } else {
                    handleWithdrawMature();
                  }
                }}
                className={`flex-1 font-black uppercase text-xs tracking-widest py-4 transition-all border cursor-pointer ${
                  isMature 
                    ? 'bg-zinc-900 border-emerald-900/10 text-emerald-400 hover:bg-emerald-950/20' 
                    : 'bg-zinc-900 border-red-900 text-red-500 hover:bg-red-950/20'
                }`}
              >
                💥 Panic Unstake {(!isMature && !specs.immune) ? 'Early (33% Tax)' : '(0% Penalty)'}
              </button>
              
              <button 
                onClick={handleWithdrawMature}
                disabled={stakedBalance <= 0}
                className="flex-1 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white font-black uppercase text-xs tracking-widest py-4 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                📥 Claim Mature Rewards
              </button>
            </div>

          </section>

          {/* Panel 2: Equipped Inmate NFT Boost Details */}
          <section className="lg:col-span-4 border border-zinc-900 bg-zinc-950/80 rounded-3xl p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(236,72,153,0.03)] space-y-6">
            
            <div>
              <div className="border-b border-zinc-900 pb-3 mb-4">
                <h2 className="text-xs text-zinc-400 font-extrabold tracking-widest uppercase mb-1">Equipped Inmate</h2>
                <p className="text-[10px] text-zinc-500">Metaplex digital collection verification.</p>
              </div>

              {/* Custom SVG / Gradient generator matching the equipped NFT's style */}
              <div className="w-full aspect-square border border-zinc-850 rounded-2xl flex flex-col items-center justify-center relative mb-4 overflow-hidden group">
                {/* Background colored layout matching procedural trait values */}
                <div className={`absolute inset-0 bg-gradient-to-b ${specs.themeColor} opacity-80`} />
                <div className="absolute inset-0 bg-black/60" />
                
                {/* Simulated 3D cell layer grids */}
                <div className="absolute inset-x-6 inset-y-12 border-x-4 border-dashed border-zinc-800/10 flex items-center justify-center" />

                <div className="z-10 text-center p-4 space-y-3">
                  <div className="w-16 h-16 rounded-full border border-zinc-805 bg-zinc-950/90 flex items-center justify-center mx-auto shadow-md">
                    <span className="text-2xl">{equippedTokenId === 777 ? '👑' : '🧑‍🚀'}</span>
                  </div>
                  <div>
                    <span className={`text-[11px] font-black tracking-widest uppercase block ${specs.textColor}`}>
                      {equippedNFT ? equippedNFT.name : 'Unattached'}
                    </span>
                    <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wider">
                      {specs.tierName} Tier Inmate
                    </span>
                  </div>
                </div>

                {/* Cyberpunk matrix ticker overlay inside frame */}
                <div className="absolute bottom-2 inset-x-0 text-center z-10 text-[8px] text-zinc-600 tracking-widest">
                  [ METAPLEX TOKEN DECODE: SUCCESS ]
                </div>
              </div>
              
              <div className="space-y-3 bg-zinc-905/10 border border-zinc-900/60 p-4 rounded-2xl">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                  <span className="text-[10px] text-zinc-500 uppercase">Multiplier Weight</span>
                  <span className={`text-xs font-bold font-mono ${specs.textColor}`}>{specs.multiplier.toFixed(2)}x share</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                  <span className="text-[10px] text-zinc-500 uppercase">Early Penalty</span>
                  <span className="text-xs font-bold text-zinc-200 font-mono">{specs.penaltyPct}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 uppercase">Bypass Immortal</span>
                  <span className="text-xs font-bold text-zinc-200 font-mono">{specs.immune ? 'TRUE' : 'FALSE'}</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/60 p-4 border border-zinc-900 rounded-2xl text-[10px] text-zinc-400 leading-relaxed flex items-start gap-2 font-sans">
              <span className="text-purple-400 text-xs mt-0.5">💡</span>
              <p>Higher tier Inmates extract significantly larger cuts from users who trigger an early panic unstake.</p>
            </div>

          </section>

        </main>
      )}

      {/* Interactive Equipment Sandbox (DYNAMICALLY POULATING FROM LOCAL STORAGE INVENTORY!) */}
      {connected && (
        <section className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 space-y-6">
          <div className="border-b border-zinc-900 pb-3">
            <h3 className="text-xs font-bold uppercase text-zinc-400 tracking-widest flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Metaplex Wallet Attachment (NFT Sandbox Inventory)</span>
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 font-sans">
              Deploy your staker companions minted inside the Mint Factory to instantly apply premium yield boosts:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            
            <button 
              onClick={() => handleEquipNFT(null)}
              className={`py-3 px-4 rounded-xl border text-left text-xs font-bold transition-all flex flex-col justify-between space-y-2 cursor-pointer ${
                equippedTokenId === null && !customTraitDiamond
                  ? 'bg-zinc-905 text-purple-400 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.1)]' 
                  : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:bg-zinc-900'
              }`}
            >
              <span className="text-[9px] text-zinc-500 font-bold font-mono">BASE</span>
              <span className="block font-medium text-zinc-200">Standard Wallet</span>
              <span className="font-mono text-[9px] text-zinc-500 pt-1">1.0x share / 33% Penalty</span>
            </button>

            {ownedNftIds.map((id) => {
              const meta = generateProceduralNFT(id);
              const tier = meta.attributes.find(a => a.trait_type === 'Tier')?.value || 'Common';
              const multiplier = meta.attributes.find(a => a.trait_type === 'Multiplier')?.value || '1.0';
              const penaltyStr = tier === 'God' ? '0% Cooldown' : '33% Cooldown';
              
              let tierColor = 'text-zinc-400';
              let btnBorderGlow = 'border-zinc-900 hover:border-zinc-800';
              
              if (tier === 'Rare') {
                tierColor = 'text-blue-300';
                btnBorderGlow = 'border-blue-500/55 shadow-[0_0_12px_rgba(59,130,246,0.1)]';
              } else if (tier === 'Epic') {
                tierColor = 'text-cyan-300';
                btnBorderGlow = 'border-cyan-500/55 shadow-[0_0_12px_rgba(6,182,212,0.1)]';
              } else if (tier === 'Legendary') {
                tierColor = 'text-purple-300';
                btnBorderGlow = 'border-purple-500/55 shadow-[0_0_12px_rgba(168,85,247,0.1)]';
              } else if (tier === 'God') {
                tierColor = 'text-yellow-250 animate-pulse';
                btnBorderGlow = 'border-yellow-500/60 shadow-[0_0_20px_rgba(234,179,8,0.22)]';
              }

              return (
                <button 
                  key={id}
                  onClick={() => handleEquipNFT(id)}
                  className={`py-3 px-4 rounded-xl border text-left text-xs font-bold transition-all flex flex-col justify-between space-y-2 cursor-pointer ${
                    equippedTokenId === id 
                      ? `bg-zinc-900 ${tierColor} ${btnBorderGlow}` 
                      : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:bg-zinc-900'
                  }`}
                >
                  <span className={`text-[9px] font-black uppercase tracking-wider ${tier === 'God' ? 'text-yellow-500' : 'text-zinc-500'}`}>
                    {tier} {tier === 'God' ? '👑' : ''}
                  </span>
                  <span className="block font-medium truncate text-zinc-200 text-xs" title={meta.name}>
                    #{id} {tier === 'God' ? 'Warden God' : 'Inmate'}
                  </span>
                  <span className="font-mono text-[9px] text-zinc-500 pt-1">{multiplier}x boost / {penaltyStr}</span>
                </button>
              );
            })}

          </div>

          {/* Solid Diamond special attribute modifier checklist */}
          <div className="pt-4 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-300 uppercase block tracking-wider">Special Metaplex Attribute Search override:</span>
              <p className="text-[10px] text-zinc-500 font-sans">
                Force query client metadata index files for custom traits. Activates if any held NFT contains the "Solid Diamond" attribute texture.
              </p>
            </div>
            <button 
              onClick={handleToggleSolidDiamond}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border font-mono cursor-pointer ${
                customTraitDiamond 
                  ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/40' 
                  : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850'
              }`}
            >
              {customTraitDiamond ? '⚡ Solid Diamond Active (2.0x Override)' : '🔍 Scan for Solid Diamond Attribute'}
            </button>
          </div>
        </section>
      )}

      {/* Simulated Solana Clock Controller */}
      <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
          <div className="flex items-center space-x-2.5">
            <Clock className="text-zinc-500 w-4 h-4" />
            <div>
              <h4 className="text-xs font-bold text-zinc-205 uppercase tracking-widest">Simulated Solana Clock & Epoch Timers</h4>
              <p className="text-[10px] text-zinc-500 font-sans">Fast-forward slot time to test staking lock, mature withdrawals, and early tax distributions.</p>
            </div>
          </div>
          <span className="text-[10px] bg-zinc-900 text-zinc-400 border border-zinc-850 px-3 py-1.5 rounded font-mono">
            Slot Timestamp: {simulatedTime} (UNIX epoch)
          </span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-zinc-900/10 p-4 border border-zinc-900 rounded-2xl">
          <span className="text-xs font-bold text-zinc-400 block font-mono">
            🗓️ CURRENT BLOCK TIME: {getSimulatedDateTimeString(simulatedTime)}
          </span>
          <div className="flex flex-wrap gap-2 justify-center">
            <button 
              onClick={() => fastForwardTime(3600)}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-xs font-bold text-zinc-300 rounded font-mono cursor-pointer"
            >
              +1 Hour
            </button>
            <button 
              onClick={() => fastForwardTime(24 * 3600)}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-xs font-bold text-zinc-300 rounded font-mono cursor-pointer"
            >
              +1 Day
            </button>
            <button 
              onClick={() => fastForwardTime(7 * 24 * 3600)}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-xs font-bold text-zinc-300 rounded font-mono cursor-pointer"
            >
              +7 Days (Matured Lock)
            </button>
            <button 
              onClick={() => fastForwardTime(30 * 24 * 3600)}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-xs font-bold text-zinc-300 rounded font-mono cursor-pointer"
            >
              +30 Days (Complete Cycle)
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Simulated Explorer Transactions */}
      <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-3xl space-y-4">
        <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-zinc-400 flex items-center space-x-1.5 border-b border-zinc-900 pb-3 block">
          <ReceiptText className="w-4 h-4 text-purple-400" />
          <span>Solana Sandbox Ledger Explorer (CPI Calls Program Log)</span>
        </span>

        <div className="space-y-3.5 max-h-[300px] overflow-y-auto divide-y divide-zinc-900">
          {transactions.map((tx) => (
            <div key={tx.id} className="pt-3 pb-1 text-[11px] font-mono space-y-1.5">
              <div className="flex justify-between items-center text-zinc-500">
                <span className="text-purple-400 font-bold text-xs truncate max-w-[150px]">{tx.signature}</span>
                <span>{new Date(tx.timestamp * 1000).toLocaleTimeString()}</span>
              </div>

              <div className="flex justify-between items-start gap-1">
                <div className="flex items-center space-x-2">
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold tracking-widest ${
                    tx.type === 'DEPOSIT' ? 'bg-blue-950 text-blue-300 border border-blue-900/30' :
                    tx.type === 'WITHDRAW_EARLY' ? 'bg-red-950 text-red-300 border border-red-900/30' :
                    tx.type === 'WITHDRAW_MATURE' ? 'bg-emerald-950 text-emerald-300 border border-emerald-900/30' :
                    tx.type === 'NFT_MINT' ? 'bg-pink-950 text-pink-300 border border-pink-900/30' :
                    'bg-zinc-900 text-zinc-400 border border-zinc-800/40'
                  }`}>
                    {tx.type}
                  </span>
                  {tx.amount > 0 && (
                    <span className="text-zinc-305 font-bold font-mono">{tx.amount} $PAPER</span>
                  )}
                </div>
                <span className="text-emerald-400 text-[10px]">Status: {tx.status}</span>
              </div>

              <p className="text-zinc-455 block pt-0.5 font-sans leading-relaxed text-[11px] bg-zinc-900/30 p-2.5 rounded border border-zinc-900/50">
                {tx.details}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pop-Up Warning Overlay (The Paper-Hand Trap) */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="w-full max-w-md border-2 border-red-650 bg-zinc-950 p-6 shadow-[0_0_50px_rgba(220,38,38,0.3)] rounded-2xl space-y-6">
            <div className="space-y-2">
              <h3 className="text-red-500 font-black text-lg tracking-widest uppercase flex items-center space-x-2">
                <span>⚠️ COWARDICE DETECTED ⚠️</span>
              </h3>
              <p className="text-zinc-300 text-xs leading-relaxed font-sans mt-2">
                You are attempting to unpack your tokens prior to completing your full 7-day sentence. This action activates a strict <span className="text-red-400 font-bold">33% paper-hand tax deduction</span>. 
                <br /><br />
                <span className="text-white font-mono bg-zinc-900 px-2 py-1 border border-zinc-805 rounded font-bold text-xs">
                  { (stakedBalance * 0.33).toFixed(0) } $PAPER
                </span> will be immediately seized and distributed directly back to the Diamond Hand pool (28% remaining) and the Warden treasury (5%).
              </p>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handlePanicWithdrawConfirm}
                className="flex-1 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black uppercase text-xs tracking-widest py-3 transition-all rounded shadow-md cursor-pointer text-center"
              >
                I Am Weak. Seize Tokens.
              </button>
              <button 
                onClick={() => setShowWarning(false)}
                className="flex-1 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-black uppercase text-xs tracking-widest py-3 transition-all rounded shadow-sm cursor-pointer text-center"
              >
                Return to Cell (HODL)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
