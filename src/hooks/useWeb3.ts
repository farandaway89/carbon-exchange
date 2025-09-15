'use client';

import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { Web3State, isEthereumProvider } from '../types/web3';
import { Web3Error, handleWeb3Error } from '../utils/errors';

export const useWeb3 = () => {
  const [state, setState] = useState<Web3State>({
    provider: null,
    signer: null,
    account: null,
    balance: null,
    isConnecting: false,
    error: null,
  });

  const connectSimulation = useCallback(() => {
    const mockAccount = '0x742d35Cc6435C4532cce2089c98C4C5E4321F1F5';
    const mockBalance = '12.5438';
    
    setState({
      provider: null,
      signer: null,
      account: mockAccount,
      balance: mockBalance,
      isConnecting: false,
      error: null,
    });
  }, []);

  const connectWallet = useCallback(async () => {
    if (typeof window === 'undefined' || !window.ethereum || !isEthereumProvider(window.ethereum)) {
      const error = new Web3Error('MetaMask가 설치되지 않았습니다. 시뮬레이션 모드를 사용하세요.', 'NO_PROVIDER');
      setState(prev => ({ ...prev, error: handleWeb3Error(error) }));
      return;
    }

    setState(prev => ({ ...prev, isConnecting: true, error: null }));

    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const account = await signer.getAddress();
      const balance = await provider.getBalance(account);

      setState({
        provider,
        signer,
        account,
        balance: ethers.formatEther(balance),
        isConnecting: false,
        error: null,
      });
    } catch (error: unknown) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: handleWeb3Error(error),
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({
      provider: null,
      signer: null,
      account: null,
      balance: null,
      isConnecting: false,
      error: null,
    });
  }, []);

  // 계정 변경 감지
  useEffect(() => {
    if (typeof window === 'undefined' || !window.ethereum || !isEthereumProvider(window.ethereum)) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        disconnect();
      } else if (accounts[0] !== state.account) {
        connectWallet();
      }
    };

    const handleChainChanged = (...args: unknown[]) => {
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      if (window.ethereum && isEthereumProvider(window.ethereum)) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [state.account, connectWallet, disconnect]);

  // 페이지 로드 시 이미 연결된 계정 확인
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window === 'undefined' || !window.ethereum || !isEthereumProvider(window.ethereum)) return;

      try {
        const accounts = await window.ethereum.request({
          method: 'eth_accounts'
        }) as string[];

        if (accounts.length > 0) {
          connectWallet();
        }
      } catch (error) {
        console.log('자동 연결 확인 실패:', error);
      }
    };

    checkConnection();
  }, [connectWallet]);

  return {
    ...state,
    connectWallet,
    connectSimulation,
    disconnect,
    isConnected: !!state.account,
  };
};

