'use client';

import { useState } from 'react';
import { PieChart, BarChart3, TrendingUp, TrendingDown, Calendar, Download, Filter, Eye } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface CarbonCredit {
  id: string;
  projectName: string;
  country: string;
  type: string;
  vintage: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  purchaseDate: string;
  status: 'active' | 'retired' | 'pending';
  certification: string;
}

interface PortfolioSummary {
  totalCredits: number;
  totalValue: number;
  totalInvestment: number;
  unrealizedGain: number;
  retiredCredits: number;
}

const carbonCredits: CarbonCredit[] = [
  {
    id: '1',
    projectName: '브라질 아마존 산림보전 프로젝트',
    country: '브라질',
    type: 'REDD+',
    vintage: '2024',
    quantity: 250,
    purchasePrice: 78.50,
    currentPrice: 85.20,
    purchaseDate: '2024-11-15',
    status: 'active',
    certification: 'VCS'
  },
  {
    id: '2',
    projectName: '인도 태양광 발전 프로젝트',
    country: '인도',
    type: '재생에너지',
    vintage: '2023',
    quantity: 180,
    purchasePrice: 72.30,
    currentPrice: 79.40,
    purchaseDate: '2024-10-22',
    status: 'active',
    certification: 'CDM'
  },
  {
    id: '3',
    projectName: '케냐 바이오매스 프로젝트',
    country: '케냐',
    type: '바이오매스',
    vintage: '2024',
    quantity: 120,
    purchasePrice: 65.80,
    currentPrice: 68.90,
    purchaseDate: '2024-09-08',
    status: 'retired',
    certification: 'Gold Standard'
  },
  {
    id: '4',
    projectName: '베트남 풍력 발전 프로젝트',
    country: '베트남',
    type: '재생에너지',
    vintage: '2024',
    quantity: 300,
    purchasePrice: 81.20,
    currentPrice: 83.50,
    purchaseDate: '2024-12-03',
    status: 'active',
    certification: 'VCS'
  },
  {
    id: '5',
    projectName: '콜롬비아 메탄 회수 프로젝트',
    country: '콜롬비아',
    type: '메탄회수',
    vintage: '2023',
    quantity: 90,
    purchasePrice: 88.40,
    currentPrice: 92.10,
    purchaseDate: '2024-08-19',
    status: 'pending',
    certification: 'CDM'
  }
];

const calculatePortfolioSummary = (credits: CarbonCredit[]): PortfolioSummary => {
  const totalCredits = credits.reduce((sum, credit) => sum + credit.quantity, 0);
  const totalInvestment = credits.reduce((sum, credit) => sum + (credit.quantity * credit.purchasePrice), 0);
  const totalValue = credits.reduce((sum, credit) => sum + (credit.quantity * credit.currentPrice), 0);
  const unrealizedGain = totalValue - totalInvestment;
  const retiredCredits = credits.filter(credit => credit.status === 'retired')
                              .reduce((sum, credit) => sum + credit.quantity, 0);

  return {
    totalCredits,
    totalValue,
    totalInvestment,
    unrealizedGain,
    retiredCredits
  };
};

export default function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState('전체');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const filters = ['전체', 'active', 'retired', 'pending'];
  const filterNames = {
    '전체': '전체',
    'active': '활성',
    'retired': '은퇴',
    'pending': '대기중'
  };

  const filteredCredits = selectedFilter === '전체'
    ? carbonCredits
    : carbonCredits.filter(credit => credit.status === selectedFilter);

  const portfolioSummary = calculatePortfolioSummary(carbonCredits);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'retired': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '활성';
      case 'retired': return '은퇴';
      case 'pending': return '대기중';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-full">
              <PieChart className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            포트폴리오 관리
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            보유한 탄소배출권의 현황과 수익률을 실시간으로 모니터링하고,
            체계적인 포트폴리오 관리로 최적의 투자 성과를 달성하세요.
          </p>
        </div>

        {/* 포트폴리오 요약 */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">보유 크레딧</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {portfolioSummary.totalCredits.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">tCO2eq</p>
              </div>
              <PieChart className="h-8 w-8 text-indigo-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">포트폴리오 가치</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${portfolioSummary.totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">총 투자금</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${portfolioSummary.totalInvestment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-purple-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">미실현 손익</p>
                <p className={`text-2xl font-bold ${
                  portfolioSummary.unrealizedGain >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ${portfolioSummary.unrealizedGain >= 0 ? '+' : ''}{portfolioSummary.unrealizedGain.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              </div>
              {portfolioSummary.unrealizedGain >= 0 ? (
                <TrendingUp className="h-8 w-8 text-green-500" />
              ) : (
                <TrendingDown className="h-8 w-8 text-red-500" />
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">은퇴한 크레딧</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {portfolioSummary.retiredCredits.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">tCO2eq</p>
              </div>
              <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 dark:text-blue-400 text-sm font-bold">R</span>
              </div>
            </div>
          </div>
        </div>

        {/* 컨트롤 바 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8 transition-colors">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">필터:</span>
              </div>
              <div className="flex gap-2">
                {filters.map((filter) => (
                  <Button
                    key={filter}
                    variant={selectedFilter === filter ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedFilter(filter)}
                  >
                    {filterNames[filter as keyof typeof filterNames]}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'table' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                테이블
              </Button>
              <Button
                variant={viewMode === 'cards' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setViewMode('cards')}
              >
                카드
              </Button>
              <Button
                variant="secondary"
                size="sm"
                icon={Download}
              >
                내보내기
              </Button>
            </div>
          </div>
        </div>

        {/* 크레딧 목록 */}
        {viewMode === 'table' ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft overflow-hidden transition-colors">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      프로젝트
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      수량
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      구매가
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      현재가
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      손익
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      상태
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      액션
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredCredits.map((credit) => {
                    const gain = (credit.currentPrice - credit.purchasePrice) * credit.quantity;
                    const gainPercent = ((credit.currentPrice - credit.purchasePrice) / credit.purchasePrice) * 100;

                    return (
                      <tr key={credit.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {credit.projectName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {credit.country} • {credit.type} • {credit.vintage}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {credit.quantity.toLocaleString()} tCO2eq
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          ${credit.purchasePrice.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          ${credit.currentPrice.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`text-sm font-medium ${gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ${gain >= 0 ? '+' : ''}{gain.toFixed(0)}
                          </div>
                          <div className={`text-xs ${gain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            ({gainPercent >= 0 ? '+' : ''}{gainPercent.toFixed(1)}%)
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(credit.status)}`}>
                            {getStatusText(credit.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <Button
                            variant="outline"
                            size="sm"
                            icon={Eye}
                            className="mr-2"
                          >
                            상세
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCredits.map((credit) => {
              const gain = (credit.currentPrice - credit.purchasePrice) * credit.quantity;
              const gainPercent = ((credit.currentPrice - credit.purchasePrice) / credit.purchasePrice) * 100;

              return (
                <div
                  key={credit.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors hover:shadow-md"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(credit.status)}`}>
                      {getStatusText(credit.status)}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{credit.certification}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {credit.projectName}
                  </h3>

                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {credit.country} • {credit.type} • {credit.vintage}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">수량</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {credit.quantity.toLocaleString()} tCO2eq
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">현재가</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        ${credit.currentPrice.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">손익</span>
                      <div className="text-right">
                        <div className={`text-sm font-medium ${gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${gain >= 0 ? '+' : ''}{gain.toFixed(0)}
                        </div>
                        <div className={`text-xs ${gain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          ({gainPercent >= 0 ? '+' : ''}{gainPercent.toFixed(1)}%)
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Eye}
                      className="w-full"
                    >
                      상세 보기
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}