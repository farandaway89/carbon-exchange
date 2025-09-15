'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TrendingUp, Shield, Globe, Users, BarChart3, Calculator, BookOpen, Zap } from 'lucide-react';
import { Button, LoadingSpinner, CardSkeleton } from '../components/ui';
import { Header } from '../components/common';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalVolume: 0,
    companies: 0,
    co2Saved: 0
  });

  // 실제 데이터를 시뮬레이션하는 로딩 효과
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        totalVolume: 12000000,
        companies: 500,
        co2Saved: 2500000
      });
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <Header />

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl transition-colors">
              탄소배출권 거래소
              <span className="block text-green-600 dark:text-green-400 text-3xl sm:text-4xl md:text-5xl mt-2">
                ESG 혁신의 중심
              </span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 dark:text-gray-300 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl transition-colors">
              블록체인 기술로 투명하고 안전한 탄소배출권 거래를 실현합니다.
              지속가능한 미래를 위한 ESG 경영의 새로운 표준을 만들어가세요.
            </p>
            <div className="mt-5 mx-auto md:mt-8">
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-2xl mx-auto">
                <Link href="/trading" className="w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={TrendingUp}
                    className="w-full sm:w-auto transform hover:scale-105 transition-all duration-200"
                  >
                    거래 시작하기
                  </Button>
                </Link>
                <Link href="/learn" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    icon={BookOpen}
                    className="w-full sm:w-auto transform hover:scale-105 transition-all duration-200"
                  >
                    학습센터
                  </Button>
                </Link>
                <Link href="/calculator" className="w-full sm:w-auto">
                  <Button
                    variant="secondary"
                    size="lg"
                    icon={Calculator}
                    className="w-full sm:w-auto transform hover:scale-105 transition-all duration-200"
                  >
                    탄소계산기
                  </Button>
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
        <div className="bg-green-600 dark:bg-green-700 transition-colors">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                신뢰받는 탄소배출권 거래 플랫폼
              </h2>
              <p className="mt-3 text-xl text-green-200 dark:text-green-100 sm:mt-4">
                투명하고 효율적인 거래로 지속가능한 미래를 만들어갑니다
              </p>
            </div>
            <dl className="mt-10 text-center sm:max-w-3xl sm:mx-auto sm:grid sm:grid-cols-3 sm:gap-8">
              <div className="flex flex-col">
                <dt className="order-2 mt-2 text-lg leading-6 font-medium text-green-200 dark:text-green-100">
                  총 거래량
                </dt>
                <dd className="order-1 text-5xl font-extrabold text-white">
                  {isLoading ? (
                    <div className="flex justify-center">
                      <LoadingSpinner size="lg" color="border-white" />
                    </div>
                  ) : (
                    `${(stats.totalVolume / 1000000).toFixed(1)}M+`
                  )}
                </dd>
              </div>
              <div className="flex flex-col mt-10 sm:mt-0">
                <dt className="order-2 mt-2 text-lg leading-6 font-medium text-green-200 dark:text-green-100">
                  참여 기업
                </dt>
                <dd className="order-1 text-5xl font-extrabold text-white">
                  {isLoading ? (
                    <div className="flex justify-center">
                      <LoadingSpinner size="lg" color="border-white" />
                    </div>
                  ) : (
                    `${stats.companies}+`
                  )}
                </dd>
              </div>
              <div className="flex flex-col mt-10 sm:mt-0">
                <dt className="order-2 mt-2 text-lg leading-6 font-medium text-green-200 dark:text-green-100">
                  CO2 절약량 (톤)
                </dt>
                <dd className="order-1 text-5xl font-extrabold text-white">
                  {isLoading ? (
                    <div className="flex justify-center">
                      <LoadingSpinner size="lg" color="border-white" />
                    </div>
                  ) : (
                    `${(stats.co2Saved / 1000000).toFixed(1)}M`
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div className="space-y-8 xl:col-span-1">
              <div className="flex items-center">
                <Globe className="h-8 w-8 text-green-400 mr-2" />
                <span className="text-xl font-bold text-white">Carbon Exchange</span>
              </div>
              <p className="text-gray-300 dark:text-gray-400 text-base transition-colors">
                블록체인 기술로 투명하고 안전한 탄소배출권 거래를 실현하는 차세대 플랫폼입니다.
                ESG 경영의 새로운 표준을 함께 만들어가세요.
              </p>
              <div className="flex space-x-4">
                <Link href="/trading" className="text-green-400 hover:text-green-300 transition-colors">
                  거래소
                </Link>
                <Link href="/learn" className="text-green-400 hover:text-green-300 transition-colors">
                  학습센터
                </Link>
                <Link href="/esg" className="text-green-400 hover:text-green-300 transition-colors">
                  ESG
                </Link>
                <Link href="/dashboard" className="text-green-400 hover:text-green-300 transition-colors">
                  대시보드
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 dark:border-gray-600 pt-8 transition-colors">
            <p className="text-base text-gray-400 dark:text-gray-500 xl:text-center transition-colors">
              &copy; 2025 Carbon Exchange. 지속가능한 미래를 위한 혁신.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}