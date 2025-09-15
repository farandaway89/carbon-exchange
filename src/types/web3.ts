import { ethers } from 'ethers';

// Ethereum provider interface
export interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on: (eventName: string, handler: (...args: unknown[]) => void) => void;
  removeListener: (eventName: string, handler: (...args: unknown[]) => void) => void;
  isMetaMask?: boolean;
}

// Extended window interface for Ethereum
declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

// Web3 state interface
export interface Web3State {
  provider: ethers.BrowserProvider | null;
  signer: ethers.Signer | null;
  account: string | null;
  balance: string | null;
  isConnecting: boolean;
  error: string | null;
}

// Web3 context interface
export interface Web3ContextType extends Web3State {
  connectWallet: () => Promise<void>;
  connectSimulation: () => void;
  disconnect: () => void;
  isConnected: boolean;
}

// Type guard for Ethereum provider
export const isEthereumProvider = (obj: unknown): obj is EthereumProvider => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'request' in obj &&
    typeof (obj as Record<string, unknown>).request === 'function'
  );
};

// Transaction types
export interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  creditId: string;
  amount: number;
  price: number;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  hash?: string;
}

// Carbon credit interface
export interface CarbonCredit {
  id: string;
  name: string;
  type: string;
  price: number;
  change: number;
  volume: number;
  verified: boolean;
  location: string;
  description?: string;
  expiry?: Date;
  standard?: string;
}

// Notification interface
export interface Notification {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  id?: string;
}