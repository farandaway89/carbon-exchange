'use client';

import { useWeb3Context } from '../contexts/Web3Context';
import Link from 'next/link';
import { TrendingUp, Shield, Globe, Users, Wallet } from 'lucide-react';
import { formatAddress } from '../utils/validation';
import { Button, LoadingSpinner } from '../components/ui';

export default function Home() {
  const { account, balance, connectWallet, connectSimulation, isConnecting, isConnected } = useWeb3Context();


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Globe className="h-8 w-8 text-green-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">Carbon Exchange</h1>
            </div>
            <nav className="flex space-x-8" role="navigation" aria-label="주요 메뉴">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1">
                홈
              </Link>
              <Link href="/trading" className="text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1">
                거래
              </Link>
              <Link href="/esg" className="text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1">
                ESG
              </Link>
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1">
                대시보드
              </Link>
            </nav>
            {isConnected ? (
              <div className="flex items-center bg-green-100 px-4 py-2 rounded-lg">
                <Wallet className="h-4 w-4 text-green-600 mr-2" />
                <div className="text-green-800">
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
                >
                  시뮬레이션
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              탄소배출권 거래소
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              블록체인 기술로 투명하고 안전한 탄소배출권 거래를 실현합니다. ESG 경영의 새로운 표준을 만들어가세요.
            </p>
            <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
              <div className="rounded-md shadow">
                <Link href="/trading" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 md:py-4 md:text-lg md:px-10">
                  거래 시작하기
                </Link>
              </div>
              <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <Link href="/learn" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-green-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10">
                  자세히 알아보기
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
              <h2 className="text-base text-green-600 font-semibold tracking-wide uppercase">특징</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                차세대 탄소배출권 거래 플랫폼
              </p>
            </div>

            <div className="mt-10">
              <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                    <Shield className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">블록체인 보안</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">
                    스마트 컨트랙트를 통한 투명하고 안전한 거래 보장
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">실시간 가격</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">
                    시장 데이터 기반의 실시간 탄소배출권 가격 정보
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                    <Users className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">ESG 통합</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">
                    ESG 경영 데이터와 연동된 종합적인 환경 관리
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                    <Globe className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">글로벌 표준</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">
                    국제 탄소 표준을 준수하는 검증된 배출권 거래
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-green-600">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                신뢰받는 탄소배출권 거래 플랫폼
              </h2>
              <p className="mt-3 text-xl text-green-200 sm:mt-4">
                투명하고 효율적인 거래로 지속가능한 미래를 만들어갑니다
              </p>
            </div>
            <dl className="mt-10 text-center sm:max-w-3xl sm:mx-auto sm:grid sm:grid-cols-3 sm:gap-8">
              <div className="flex flex-col">
                <dt className="order-2 mt-2 text-lg leading-6 font-medium text-green-200">
                  총 거래량
                </dt>
                <dd className="order-1 text-5xl font-extrabold text-white">12M+</dd>
              </div>
              <div className="flex flex-col mt-10 sm:mt-0">
                <dt className="order-2 mt-2 text-lg leading-6 font-medium text-green-200">
                  참여 기업
                </dt>
                <dd className="order-1 text-5xl font-extrabold text-white">500+</dd>
              </div>
              <div className="flex flex-col mt-10 sm:mt-0">
                <dt className="order-2 mt-2 text-lg leading-6 font-medium text-green-200">
                  CO2 절약량 (톤)
                </dt>
                <dd className="order-1 text-5xl font-extrabold text-white">2.5M</dd>
              </div>
            </dl>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div className="space-y-8 xl:col-span-1">
              <div className="flex items-center">
                <Globe className="h-8 w-8 text-green-400 mr-2" />
                <span className="text-xl font-bold text-white">Carbon Exchange</span>
              </div>
              <p className="text-gray-300 text-base">
                블록체인 기술로 투명하고 안전한 탄소배출권 거래를 실현하는 차세대 플랫폼입니다.
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-8">
            <p className="text-base text-gray-400 xl:text-center">
              &copy; 2024 Carbon Exchange. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}