import React from 'react';
import { MockWalletProvider } from './components/mock-wallet';
import LoreDashboard from './components/LoreDashboard';

export default function App() {
  return (
    <MockWalletProvider>
      <LoreDashboard />
    </MockWalletProvider>
  );
}
