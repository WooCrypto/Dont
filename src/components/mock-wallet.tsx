import React, { createContext, useContext, useState } from 'react';

// Mock types for seamless compatibility with Solana wallet adapter
export interface WalletContextState {
  connected: boolean;
  publicKey: { toBase58: () => string; toString: () => string } | null;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
}

const WalletContext = createContext<WalletContextState>({
  connected: false,
  publicKey: null,
  connect: async () => {},
  disconnect: async () => {}
});

export function MockWalletProvider({ children }: { children: React.ReactNode }) {
  const [connected, setConnected] = useState<boolean>(true); // Default connected for instant sandbox play
  const [pubKey] = useState<string>("PPenU6g9Y3h7Dk8M129nBvS2e4W5qR11");
  
  const connect = async () => setConnected(true);
  const disconnect = async () => setConnected(false);

  return (
    <WalletContext.Provider value={{
      connected,
      publicKey: connected ? { toBase58: () => pubKey, toString: () => pubKey } : null,
      connect,
      disconnect
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  return useContext(WalletContext);
}

export function WalletMultiButton({ className }: { className?: string }) {
  const { connected, publicKey, connect, disconnect } = useWallet();
  return (
    <button
      onClick={() => connected ? disconnect() : connect()}
      className={`px-4 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-semibold uppercase tracking-wider rounded-md border border-transparent transition-all cursor-pointer ${className}`}
    >
      {connected ? `Connected: ${publicKey?.toBase58().slice(0, 6)}...` : 'Connect Wallet'}
    </button>
  );
}
