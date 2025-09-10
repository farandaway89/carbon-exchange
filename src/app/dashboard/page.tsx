'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Globe, Activity, TrendingUp, Users, Shield, DollarSign, Leaf } from 'lucide-react';

interface DashboardMetric {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
}

interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

const mockMetrics: DashboardMetric[] = [
  {
    title: '총 포트폴리오 가치',
    value: '$125,400',
    change: '+8.2%',
    changeType: 'positive',
    icon: <DollarSign className="h-6 w-6" />
  },
  {
    title: '보유 탄소배출권',
    value: '3,450 tCO2eq',
    change: '+250 tCO2eq',
    changeType: 'positive',
    icon: <Leaf className="h-6 w-6" />
  },
  {
    title: 'ESG 평균 점수',
    value: '85/100',
    change: '+2점',
    changeType: 'positive',
    icon: <Shield className="h-6 w-6" />
  },
  {
    title: '월간 거래량',
    value: '580 tCO2eq',
    change: '+12%',
    changeType: 'positive',
    icon: <Activity className="h-6 w-6" />
  }
];

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'buy',
    amount: 100,
    price: 28.50,
    timestamp: '2024-09-10T10:30:00Z',
    status: 'completed'
  },
  {
    id: '2',
    type: 'sell',
    amount: 50,
    price: 32.80,
    timestamp: '2024-09-09T15:45:00Z',
    status: 'completed'
  },
  {
    id: '3',
    type: 'buy',
    amount: 200,
    price: 25.60,
    timestamp: '2024-09-08T09:20:00Z',
    status: 'completed'
  },
  {
    id: '4',
    type: 'buy',
    amount: 75,
    price: 29.90,
    timestamp: '2024-09-07T14:15:00Z',
    status: 'pending'
  }
];

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | '3m'>('30d');

  const formatDateTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: Transaction['status']) => {
    const styles = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800'
    };
    
    const labels = {
      completed: '완료',
      pending: '진행중',
      failed: '실패'
    };

    return (
      <span className={`px-2 py-1 text-xs rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="mr-4">
                <ArrowLeft className="h-6 w-6 text-gray-600 hover:text-gray-900" />
              </Link>
              <Globe className="h-8 w-8 text-green-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
            </div>
            
            <div className="flex space-x-2">
              {(['24h', '7d', '30d', '3m'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 text-sm rounded ${
                    timeRange === range
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mockMetrics.map((metric, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-blue-600">
                  {metric.icon}
                </div>
                <div className={`text-sm font-medium ${
                  metric.changeType === 'positive' ? 'text-green-600' :
                  metric.changeType === 'negative' ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  {metric.change}
                </div>
              </div>
              
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-gray-600">
                {metric.title}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Portfolio Chart */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">포트폴리오 성과</h2>
                <div className="flex items-center text-green-600">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">+8.2% (30일)</span>
                </div>
              </div>
              
              {/* Placeholder for chart */}
              <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Activity className="h-12 w-12 text-green-600 mx-auto mb-2" />
                  <p className="text-gray-600">포트폴리오 성과 차트</p>
                  <p className="text-sm text-gray-500">실제 차트는 Chart.js나 다른 차트 라이브러리로 구현</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">+$10,240</div>
                  <div className="text-sm text-gray-600">총 수익</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">15</div>
                  <div className="text-sm text-gray-600">총 거래 횟수</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">87%</div>
                  <div className="text-sm text-gray-600">수익 거래 비율</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">최근 거래</h3>
                <Link 
                  href="/trading" 
                  className="text-green-600 hover:text-green-800 text-sm font-medium"
                >
                  모두 보기
                </Link>
              </div>
              
              <div className="space-y-3">
                {mockTransactions.map((transaction) => (
                  <div key={transaction.id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center">
                        <span className={`text-sm font-medium ${
                          transaction.type === 'buy' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'buy' ? '매수' : '매도'}
                        </span>
                        <span className="ml-2 text-sm text-gray-600">
                          {transaction.amount} tCO2eq
                        </span>
                      </div>
                      {getStatusBadge(transaction.status)}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">
                        ${transaction.price}/tCO2eq
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDateTime(transaction.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Link 
                href="/trading"
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg block text-center"
              >
                새 거래 시작
              </Link>
            </div>
          </div>
        </div>

        {/* ESG Integration */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">ESG 통합 현황</h2>
            <Link 
              href="/esg" 
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ESG 관리로 이동
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-lg font-semibold text-green-600">Environmental</div>
              <div className="text-2xl font-bold">85/100</div>
              <div className="text-sm text-gray-600">환경 경영 점수</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-lg font-semibold text-blue-600">Social</div>
              <div className="text-2xl font-bold">78/100</div>
              <div className="text-sm text-gray-600">사회적 책임 점수</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-lg font-semibold text-purple-600">Governance</div>
              <div className="text-2xl font-bold">92/100</div>
              <div className="text-sm text-gray-600">지배구조 점수</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}