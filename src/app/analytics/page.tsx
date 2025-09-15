'use client';

import { useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Globe, Calendar, Filter } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface MarketData {
  date: string;
  price: number;
  volume: number;
  change: number;
}

interface RegionData {
  region: string;
  volume: number;
  avgPrice: number;
  projects: number;
}

const marketData: MarketData[] = [
  { date: '2025-01', price: 85.5, volume: 1250000, change: 5.2 },
  { date: '2024-12', price: 81.2, volume: 1180000, change: -2.1 },
  { date: '2024-11', price: 83.0, volume: 1320000, change: 7.8 },
  { date: '2024-10', price: 77.1, volume: 980000, change: -1.5 },
  { date: '2024-09', price: 78.3, volume: 1100000, change: 3.4 },
  { date: '2024-08', price: 75.7, volume: 950000, change: -4.2 },
];

const regionData: RegionData[] = [
  { region: '북미', volume: 4200000, avgPrice: 92.3, projects: 156 },
  { region: '유럽', volume: 3800000, avgPrice: 88.7, projects: 142 },
  { region: '아시아-태평양', volume: 2900000, avgPrice: 78.4, projects: 98 },
  { region: '라틴아메리카', volume: 1600000, avgPrice: 72.1, projects: 67 },
  { region: '아프리카', volume: 890000, avgPrice: 65.8, projects: 34 },
];

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('6개월');
  const [selectedMetric, setSelectedMetric] = useState('가격');

  const periods = ['1개월', '3개월', '6개월', '1년', '전체'];
  const metrics = ['가격', '거래량', '변동률'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
              <BarChart3 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            탄소시장 분석센터
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            실시간 탄소배출권 시장 데이터와 심층 분석으로 투자 결정을 지원합니다.
            글로벌 탄소시장의 트렌드를 한눈에 파악하세요.
          </p>
        </div>

        {/* 필터 및 컨트롤 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8 transition-colors">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">필터:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {periods.map((period) => (
                <Button
                  key={period}
                  variant={selectedPeriod === period ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedPeriod(period)}
                >
                  {period}
                </Button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {metrics.map((metric) => (
              <Button
                key={metric}
                variant={selectedMetric === metric ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => setSelectedMetric(metric)}
              >
                {metric}
              </Button>
            ))}
          </div>
        </div>

        {/* 주요 지표 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">현재가</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">$85.50</p>
              </div>
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+5.2%</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">일일 거래량</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">1.25M</p>
              </div>
              <div className="text-blue-600">
                <BarChart3 className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">시장 규모</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">$12.4B</p>
              </div>
              <div className="text-purple-600">
                <Globe className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">활성 프로젝트</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">497</p>
              </div>
              <div className="text-orange-600">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        {/* 가격 추이 차트 영역 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8 transition-colors">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            가격 추이 분석 ({selectedPeriod})
          </h2>
          <div className="h-64 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto text-gray-400 mb-2" />
              <p className="text-gray-500 dark:text-gray-400">
                인터랙티브 차트 영역 (차트 라이브러리 연동 필요)
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-6 gap-4 text-sm">
            {marketData.map((data, index) => (
              <div key={index} className="text-center">
                <p className="text-gray-600 dark:text-gray-400">{data.date}</p>
                <p className="font-semibold text-gray-900 dark:text-white">${data.price}</p>
                <p className={`text-xs ${data.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {data.change > 0 ? '+' : ''}{data.change}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 지역별 분석 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8 transition-colors">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            지역별 시장 현황
          </h2>
          <div className="space-y-4">
            {regionData.map((region, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Globe className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{region.region}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {region.projects}개 프로젝트 활성화
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    ${region.avgPrice}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {(region.volume / 1000000).toFixed(1)}M 거래량
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 시장 인사이트 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-8 transition-colors">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            주간 시장 인사이트
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200">
                시장 동향 분석
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  북미 지역 탄소배출권 가격이 전월 대비 8.3% 상승
                </li>
                <li className="flex items-start">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  아시아-태평양 지역 거래량이 일시적으로 감소세
                </li>
                <li className="flex items-start">
                  <BarChart3 className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  신규 검증 프로젝트 수가 전 분기 대비 15% 증가
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200">
                투자 전망
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <Calendar className="h-4 w-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                  2025년 상반기 전망: 강세 지속 예상
                </li>
                <li className="flex items-start">
                  <Globe className="h-4 w-4 text-indigo-500 mr-2 mt-0.5 flex-shrink-0" />
                  EU ETS 정책 변화로 인한 가격 변동성 증가
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  재생에너지 프로젝트 관련 크레딧 수요 급증
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}