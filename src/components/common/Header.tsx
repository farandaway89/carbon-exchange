import React from 'react';
import Link from 'next/link';
import { Globe, Wallet } from 'lucide-react';
import { useWeb3Context } from '../../contexts/Web3Context';
import { formatAddress } from '../../utils/validation';
import { Button, LoadingSpinner, ThemeToggle } from '../ui';

const Header: React.FC = () => {
  const { account, balance, connectWallet, connectSimulation, isConnecting, isConnected } = useWeb3Context();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* 로고 */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <Globe className="h-8 w-8 text-green-600 dark:text-green-400 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Carbon Exchange</h1>
            </Link>
          </div>

          {/* 네비게이션 */}
          <nav className="hidden lg:flex space-x-4" role="navigation" aria-label="주요 메뉴">
            <Link
              href="/"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              홈
            </Link>
            <Link
              href="/trading"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              거래
            </Link>
            <Link
              href="/portfolio"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              포트폴리오
            </Link>
            <Link
              href="/analytics"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              분석
            </Link>
            <Link
              href="/esg"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              ESG
            </Link>
            <Link
              href="/enterprise"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              기업용
            </Link>
            <Link
              href="/learn"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
            >
              학습
            </Link>
          </nav>

          {/* 우측 컨트롤 */}
          <div className="flex items-center space-x-3">
            {/* 테마 토글 */}
            <ThemeToggle />

            {/* 지갑 연결 */}
            {isConnected ? (
              <div className="flex items-center bg-green-100 dark:bg-green-900 px-4 py-2 rounded-lg transition-colors">
                <Wallet className="h-4 w-4 text-green-600 dark:text-green-400 mr-2" />
                <div className="text-green-800 dark:text-green-200">
                  <div className="text-sm font-medium">{formatAddress(account!)}</div>
                  <div className="text-xs">{parseFloat(balance!).toFixed(4)} ETH</div>
                </div>
              </div>
            ) : (
              <div className="flex space-x-2">
                <Button
                  onClick={connectWallet}
                  disabled={isConnecting}
                  variant="primary"
                  size="sm"
                  icon={isConnecting ? undefined : Wallet}
                  aria-label="MetaMask 지갑 연결"
                  className="transition-all duration-200 hover:scale-105"
                >
                  {isConnecting ? (
                    <>
                      <LoadingSpinner size="sm" className="mr-2" />
                      연결 중...
                    </>
                  ) : (
                    'MetaMask'
                  )}
                </Button>
                <Button
                  onClick={connectSimulation}
                  variant="secondary"
                  size="sm"
                  aria-label="시뮬레이션 모드로 연결"
                  className="transition-all duration-200 hover:scale-105"
                >
                  시뮬레이션
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;