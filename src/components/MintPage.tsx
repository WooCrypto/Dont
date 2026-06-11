import React, { useState, useEffect } from 'react';
import { useWallet } from './mock-wallet';
import { generateProceduralNFT, NFTMetadata, LedgerTransaction } from '../types';
import NFTVisualizer from './NFTVisualizer';
import { Sparkles, Coins, Send, Layers, HelpCircle, CheckCircle, RefreshCw, AlertCircle, ShoppingBag } from 'lucide-react';

interface MintPageProps {
  onAddTransaction: (tx: LedgerTransaction) => void;
  walletBalance: number;
  setWalletBalance: React.Dispatch<React.SetStateAction<number>>;
}

export default function MintPage({ onAddTransaction, walletBalance, setWalletBalance }: MintPageProps) {
  const { connected, publicKey, connect } = useWallet();
  const [mintCount, setMintCount] = useState<number>(1);
  const [isMinting, setIsMinting] = useState<boolean>(false);
  const [mintedNFTs, setMintedNFTs] = useState<NFTMetadata[]>([]);
  const [recentlyMintedId, setRecentlyMintedId] = useState<number[]>([]);
  const [totalSupplyLeft, setTotalSupplyLeft] = useState<number>(655); // Starting count
  const [activeRevealIndex, setActiveRevealIndex] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Cost per mint in $PAPER tokens
  const COST_PER_MINT = 100;

  // Initialize and load owned NFTs
  useEffect(() => {
    const saved = localStorage.getItem('paperhand_owned_nfts');
    if (!saved) {
      localStorage.setItem('paperhand_owned_nfts', JSON.stringify([100, 550, 990, 777]));
    }
  }, []);

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!connected) {
      setErrorMessage('Please connect your Solana wallet adapter to authorize this instruction.');
      return;
    }

    const totalCost = COST_PER_MINT * mintCount;
    if (walletBalance < totalCost) {
      setErrorMessage(`Insufficient $PAPER tokens. This mint requires ${totalCost} $PAPER, but you only hold ${walletBalance}.`);
      return;
    }

    setErrorMessage('');
    setIsMinting(true);
    setMintedNFTs([]);
    setActiveRevealIndex(0);

    // Simulate Candy Machine contract processing lag
    await new Promise((resolve) => setTimeout(resolve, 1800));

    // Deduct balance
    setWalletBalance(prev => prev - totalCost);

    // Roll random token IDs and build Metadata objects
    const newMintedIds: number[] = [];
    const newMintedObjects: NFTMetadata[] = [];
    
    // Get existing owned NFTs from localStorage to append to
    const existingStr = localStorage.getItem('paperhand_owned_nfts');
    const existingIds: number[] = existingStr ? JSON.parse(existingStr) : [100, 550, 990, 777];

    for (let i = 0; i < mintCount; i++) {
      // Pick a random token ID between 1 and 1111 (excluding existing owned ones or 777 usually unless lucky)
      let tokenId = Math.floor(Math.random() * 1110) + 1;
      while (existingIds.includes(tokenId)) {
        tokenId = Math.floor(Math.random() * 1110) + 1;
      }
      
      newMintedIds.push(tokenId);
      const nftMeta = generateProceduralNFT(tokenId);
      newMintedObjects.push(nftMeta);
      existingIds.push(tokenId);
    }

    // Save back to local storage
    localStorage.setItem('paperhand_owned_nfts', JSON.stringify(existingIds));
    
    // Update dashboard states
    setMintedNFTs(newMintedObjects);
    setRecentlyMintedId(newMintedIds);
    setTotalSupplyLeft(prev => Math.max(0, prev - mintCount));
    setIsMinting(false);

    // Generate Ledger log entries
    newMintedObjects.forEach((nft) => {
      const tokenIdStr = nft.name.match(/#\d+/)?.[0] || `#${Math.random()}`;
      const sig = 'PPenTx' + Math.random().toString(36).substr(2, 14);
      onAddTransaction({
        id: Math.random().toString(),
        signature: sig,
        timestamp: Math.floor(Date.now() / 1000),
        type: 'NFT_MINT',
        wallet: publicKey ? publicKey.toString().slice(0, 12) + '...' : 'PPenU6...',
        amount: COST_PER_MINT,
        details: `CANDY MACHINE INSTANCE: Created on-chain Metaplex Non-Fungible account state for ${nft.name}. Attributes parsed successfully. Cost deducted: ${COST_PER_MINT} $PAPER.`,
        status: 'SUCCESS'
      });
    });
  };

  const activeNFT = mintedNFTs[activeRevealIndex];

  return (
    <div className="space-y-8 font-mono">
      {/* Upper Grid: Candy Machine Status & Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Candy Machine Console & Controls */}
        <div className="lg:col-span-7 bg-zinc-950/80 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-6">
            {/* Title / Header */}
            <div className="flex justify-between items-start border-b border-zinc-900 pb-4">
              <div>
                <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest block mb-1">
                  Metaplex Candy Machine V3 // Devnet-Status
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  MINT FACTORY
                </h2>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-black uppercase text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 rounded-full animate-pulse">
                Live & Open
              </span>
            </div>

            {/* Price Cards & Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-zinc-900/40 border border-zinc-900 p-4 rounded-2xl">
                <span className="text-[9px] text-zinc-500 uppercase font-black block">Single Mint Price</span>
                <p className="text-xl font-extrabold text-white mt-1">100 <span className="text-xs text-purple-400 font-mono">$PAPER</span></p>
                <span className="text-[8px] text-zinc-600 block mt-0.5">Earned inside the Cell</span>
              </div>
              
              <div className="bg-zinc-900/40 border border-zinc-900 p-4 rounded-2xl">
                <span className="text-[9px] text-zinc-500 uppercase font-black block">Mint Countdown</span>
                <p className="text-xl font-extrabold text-white mt-1">
                  {totalSupplyLeft} <span className="text-xs text-zinc-500 font-normal">/ 1111 Left</span>
                </p>
                <div className="w-full bg-zinc-950 rounded-full h-1.5 mt-2 overflow-hidden border border-zinc-900">
                  <div 
                    className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 h-full transition-all duration-500" 
                    style={{ width: `${(totalSupplyLeft / 1111) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-zinc-900/40 border border-zinc-900 p-4 rounded-2xl">
                <span className="text-[9px] text-zinc-500 uppercase font-black block">Your $PAPER Supply</span>
                <p className="text-xl font-extrabold text-emerald-400 mt-1">
                  {walletBalance.toLocaleString()} <span className="text-xs font-normal text-zinc-500">$P</span>
                </p>
                <span className="text-[8px] text-zinc-600 block mt-0.5">Mock staker liquidity</span>
              </div>
            </div>

            {/* Information warning list */}
            <div className="bg-purple-950/10 border border-purple-500/20 p-4 rounded-2xl space-y-2 text-xs text-zinc-400 leading-relaxed">
              <span className="font-bold text-purple-300 flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>On-Chain Candy Machine Rules</span>
              </span>
              <p className="text-[11px] text-zinc-500 font-sans">
                Each minted Inmate is an authentic Metaplex standard NFT storing custom on-chain trait coordinates. Minting locks up and parses random metadata assets which immediately update your premium staking multipliers inside our cell programs.
              </p>
            </div>

            {/* Interactive Mint Form */}
            <form onSubmit={handleMint} className="space-y-4 pt-4 border-t border-zinc-900">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* Mint Amount Selection */}
                <div className="w-full sm:w-auto flex-1">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-black block mb-2">
                    SELECT QUANTITY TO MINT
                  </label>
                  <div className="flex bg-zinc-950 border border-zinc-900 rounded-xl p-1">
                    {[1, 3, 5].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setMintCount(count)}
                        className={`flex-1 py-2 rounded-lg text-xs font-black transition-all cursor-pointer ${
                          mintCount === count 
                            ? 'bg-zinc-900 text-purple-400 border border-zinc-800 shadow-md' 
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {count} {count === 1 ? 'Inmate' : 'Inmates'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit button */}
                <div className="w-full sm:w-56 pt-6">
                  {connected ? (
                    <button
                      type="submit"
                      disabled={isMinting || walletBalance < COST_PER_MINT * mintCount}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-extrabold uppercase text-xs tracking-widest py-3.5 px-6 rounded-xl shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isMinting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-white" />
                          <span>SENDING TO SOLANA CLIENT...</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-white" />
                          <span>MINT FOR {(COST_PER_MINT * mintCount).toLocaleString()} $PAPER</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={connect}
                      className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-extrabold uppercase text-xs tracking-widest py-3.5 px-6 rounded-xl transition-all cursor-pointer border border-zinc-700"
                    >
                      🔌 Connect Adapter to Mint
                    </button>
                  )}
                </div>
              </div>

              {/* Error validation block */}
              {errorMessage && (
                <div className="bg-red-950/20 border border-red-900/30 p-3 rounded-xl flex items-start gap-2 text-xs text-red-400">
                  <AlertCircle className="w-4.5 h-4.5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="font-sans leading-relaxed">{errorMessage}</p>
                </div>
              )}
            </form>
          </div>

          <div className="text-[10px] text-zinc-600 mt-6 pt-4 border-t border-zinc-900/60 leading-normal">
            *This is an on-chain smart contract sandbox mimicking Solana's Metaplex protocol. The token expenditures are mock, fully persistent with your staker balance.
          </div>
        </div>

        {/* Right Side: NFT REVEAL CHAMBER */}
        <div className="lg:col-span-5 bg-zinc-950/80 border border-zinc-900 rounded-3xl p-6 flex flex-col items-center justify-center min-h-[420px] shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.02),transparent_70%)] pointer-events-none" />

          {isMinting ? (
            /* Minting animation state */
            <div className="text-center space-y-6 max-w-xs py-8 animate-pulse">
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                {/* Cyber scanner rings */}
                <div className="absolute inset-0 border border-purple-500 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                <div className="absolute inset-2 border-2 border-dashed border-pink-500 rounded-full animate-spin" style={{ animationDuration: '5s' }} />
                <div className="absolute inset-6 border border-cyan-400 rounded-full animate-pulse" />
                <span className="text-3xl">🧬</span>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-black uppercase text-pink-400 tracking-widest animate-bounce">
                  CPI Account Rent Reserve Met
                </p>
                <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                  Executing Anchor instruction: <code className="text-zinc-300">mint_nft_record()</code>. Decoding traits from base vector indices...
                </p>
              </div>
            </div>
          ) : mintedNFTs.length > 0 && activeNFT ? (
            /* Reveal minted NFT panel */
            <div className="w-full space-y-5 animate-[fadeIn_0.4s_ease-out]">
              
              {/* Carousel selector if multiple items minted */}
              {mintedNFTs.length > 1 && (
                <div className="flex justify-center items-center gap-2 mb-2">
                  <span className="text-[10px] text-zinc-500 uppercase font-black uppercase">Mint Results:</span>
                  {mintedNFTs.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveRevealIndex(idx)}
                      className={`w-6 h-6 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                        activeRevealIndex === idx
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-850'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              )}

              {/* Centered Graphic and details */}
              <div className="flex flex-col items-center">
                <NFTVisualizer metadata={activeNFT} size="md" className="border-purple-500/20" />
                
                <h3 className="text-sm font-black text-white uppercase mt-4 tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{activeNFT.name}</span>
                </h3>

                <span className={`px-2.5 py-0.5 mt-1.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                  activeNFT.attributes[0].value === 'Legendary' ? 'bg-purple-950/20 text-purple-400 border-purple-900/30' :
                  activeNFT.attributes[0].value === 'Epic' ? 'bg-cyan-950/20 text-cyan-400 border-cyan-900/30' :
                  activeNFT.attributes[0].value === 'Rare' ? 'bg-blue-950/20 text-blue-400 border-blue-900/30' :
                  'bg-zinc-900 text-zinc-500 border-zinc-800'
                }`}>
                  {activeNFT.attributes[0].value} Tier / {activeNFT.attributes[1].value}x Yield
                </span>
              </div>

              {/* Grid attributes display */}
              <div className="grid grid-cols-2 gap-2 text-[10px] bg-zinc-900/10 p-4 border border-zinc-900 rounded-2xl">
                <div>
                  <span className="text-zinc-600 block uppercase font-bold">CELL TEXTURE</span>
                  <span className="text-zinc-300 truncate block text-xs">{activeNFT.attributes[4].value}</span>
                </div>
                <div>
                  <span className="text-zinc-600 block uppercase font-bold">BODY MODEL</span>
                  <span className="text-zinc-300 truncate block text-xs">{activeNFT.attributes[5].value}</span>
                </div>
                <div className="col-span-2 pt-1.5 border-t border-zinc-900">
                  <span className="text-zinc-650 block uppercase font-bold text-[8px] mb-0.5">METAPLEX TRAIT ARWEAVE LINK:</span>
                  <code className="text-[9px] text-zinc-500 truncate block">ar://Y6B9z...{recentlyMintedId[activeRevealIndex]}.json</code>
                </div>
              </div>

              <div className="text-center">
                <p className="text-[9px] text-purple-300 font-bold uppercase animate-pulse">
                  🎉 Added to Wallet standard inventory. Immediately equipable in "Staking cell"!
                </p>
              </div>

            </div>
          ) : (
            /* Standby State */
            <div className="text-center space-y-4 max-w-xs p-6">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-850 flex items-center justify-center mx-auto text-zinc-600 text-xl animate-bounce">
                🔒
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  Standby Reveal Chamber
                </h4>
                <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                  Mint your customizable prison companions to authorize metadata decryption here. Yield and immunity attributes are assigned dynamically.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
