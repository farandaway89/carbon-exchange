'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useWeb3 } from '../hooks/useWeb3';

interface Web3ContextType {
  provider: unknown;
  signer: unknown;
  account: string | null;
  balance: string | null;
  isConnecting: boolean;
  error: string | null;
  connectWallet: () => Promise<void>;
  disconnect: () => void;
  isConnected: boolean;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const Web3Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const web3State = useWeb3();

  return (
    <Web3Context.Provider value={web3State}>
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3Context = () => {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error('useWeb3Context must be used within a Web3Provider');
  }
  return context;
};