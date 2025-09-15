'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Globe, Activity, TrendingUp, Users, Shield, DollarSign, Leaf, BarChart3, Calendar, Clock } from 'lucide-react';
import { Header } from '../../components/common';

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

interface ChartDataPoint {
  date: string;
  value: number;
  volume?: number;
}

interface MarketActivity {
  id: string;
  type: 'price_alert' | 'volume_spike' | 'new_project' | 'regulation';
  title: string;
  description: string;
  timestamp: string;
  importance: 'high' | 'medium' | 'low';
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

// 실시간 차트 데이터 시뮬레이션
const generateChartData = (days: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const baseValue = 125400;

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const randomChange = (Math.random() - 0.5) * 0.1;
    const value = baseValue * (1 + (Math.sin(i * 0.1) * 0.05) + randomChange);

    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.round(value),
      volume: Math.round(Math.random() * 1000 + 500)
    });
  }

  return data;
};

const marketActivities: MarketActivity[] = [
  {
    id: '1',
    type: 'price_alert',
    title: '탄소가격 상승 알림',
    description: 'EU ETS 가격이 $92를 돌파했습니다',
    timestamp: '2025-01-15T09:30:00Z',
    importance: 'high'
  },
  {
    id: '2',
    type: 'volume_spike',
    title: '거래량 급증',
    description: '아시아 시장 거래량이 평소보다 150% 증가',
    timestamp: '2025-01-15T08:15:00Z',
    importance: 'medium'
  },
  {
    id: '3',
    type: 'new_project',
    title: '신규 프로젝트 등록',
    description: '브라질 산림보전 프로젝트가 VCS 인증 완료',
    timestamp: '2025-01-14T16:20:00Z',
    importance: 'medium'
  },
  {
    id: '4',
    type: 'regulation',
    title: '규제 업데이트',
    description: 'EU가 새로운 탄소국경세 가이드라인 발표',
    timestamp: '2025-01-14T11:45:00Z',
    importance: 'high'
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
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // 차트 데이터 생성 및 실시간 업데이트
  useEffect(() => {
    const updateChartData = () => {
      const days = timeRange === '24h' ? 1 : timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      setChartData(generateChartData(days));
      setLastUpdate(new Date());
    };

    updateChartData();

    let interval: NodeJS.Timeout;
    if (isRealTimeEnabled) {
      interval = setInterval(updateChartData, 30000); // 30초마다 업데이트
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timeRange, isRealTimeEnabled]);

  const getActivityIcon = (type: MarketActivity['type']) => {
    switch (type) {
      case 'price_alert': return TrendingUp;
      case 'volume_spike': return BarChart3;
      case 'new_project': return Leaf;
      case 'regulation': return Shield;
      default: return Activity;
    }
  };

  const getImportanceColor = (importance: MarketActivity['importance']) => {
    switch (importance) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 대시보드 헤더 */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">포트폴리오 대시보드</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              마지막 업데이트: {lastUpdate.toLocaleTimeString('ko-KR')}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-300">실시간 업데이트</span>
              <button
                onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isRealTimeEnabled ? 'bg-green-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isRealTimeEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              {isRealTimeEnabled && (
                <div className="flex items-center text-green-600">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse mr-1"></div>
                  <Clock className="h-4 w-4" />
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              {(['24h', '7d', '30d', '3m'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 text-sm rounded transition-colors ${
                    timeRange === range
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mockMetrics.map((metric, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="text-blue-600 dark:text-blue-400">
                  {metric.icon}
                </div>
                <div className={`text-sm font-medium ${
                  metric.changeType === 'positive' ? 'text-green-600 dark:text-green-400' :
                  metric.changeType === 'negative' ? 'text-red-600 dark:text-red-400' :
                  'text-gray-600 dark:text-gray-300'
                }`}>
                  {metric.change}
                </div>
              </div>

              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {metric.title}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Portfolio Chart */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">포트폴리오 성과</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {timeRange} 기간 실시간 차트
                  </p>
                </div>
                <div className="flex items-center text-green-600 dark:text-green-400 mt-2 sm:mt-0">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">+8.2% ({timeRange})</span>
                </div>
              </div>

              {/* 실제 차트 영역 (시뮬레이션) */}
              <div className="h-80 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-4 relative overflow-hidden">
                {/* 배경 그리드 */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

                {/* 차트 데이터 표시 */}
                <div className="relative h-full flex items-end justify-between px-2">
                  {chartData.slice(-10).map((point, index) => {
                    const height = Math.min(85, Math.max(15, ((point.value - 120000) / 10000) * 50 + 30));
                    const isLast = index === chartData.slice(-10).length - 1;

                    return (
                      <div key={index} className="flex flex-col items-center flex-1 mx-1">
                        <div
                          className={`w-full rounded-t transition-all duration-1000 ${
                            isLast ? 'bg-green-500 shadow-lg' : 'bg-blue-400'
                          }`}
                          style={{ height: `${height}%` }}
                        ></div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          {new Date(point.date).getDate()}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 가격 표시 */}
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-3">
                  <div className="text-xs text-gray-600 dark:text-gray-400">현재 포트폴리오 가치</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${chartData.length > 0 ? chartData[chartData.length - 1].value.toLocaleString() : '125,400'}
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400">+$10,240 (+8.9%)</div>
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

          {/* Market Activities & Transactions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Market Activities */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">시장 활동</h3>
                <Link
                  href="/analytics"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
                >
                  분석센터
                </Link>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {marketActivities.slice(0, 4).map((activity) => {
                  const ActivityIcon = getActivityIcon(activity.type);

                  return (
                    <div key={activity.id} className={`border rounded-lg p-3 ${getImportanceColor(activity.importance)}`}>
                      <div className="flex items-start space-x-2">
                        <ActivityIcon className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium">{activity.title}</div>
                          <div className="text-xs opacity-80 mt-1">{activity.description}</div>
                          <div className="text-xs opacity-60 mt-1">
                            {new Date(activity.timestamp).toLocaleString('ko-KR')}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">최근 거래</h3>
                <Link
                  href="/portfolio"
                  className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 text-sm font-medium"
                >
                  포트폴리오
                </Link>
              </div>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {mockTransactions.slice(0, 4).map((transaction) => (
                  <div key={transaction.id} className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-2">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center">
                        <span className={`text-sm font-medium ${
                          transaction.type === 'buy' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.type === 'buy' ? '매수' : '매도'}
                        </span>
                        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                          {transaction.amount} tCO2eq
                        </span>
                      </div>
                      {getStatusBadge(transaction.status)}
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        ${transaction.price}/tCO2eq
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDateTime(transaction.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/trading"
                className="w-full mt-4 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white py-2 px-4 rounded-lg block text-center transition-colors"
              >
                새 거래 시작
              </Link>
            </div>
          </div>
        </div>

        {/* ESG Integration */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">ESG 통합 현황</h2>
            <Link
              href="/esg"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
            >
              ESG 관리로 이동
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <Leaf className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-lg font-semibold text-green-600 dark:text-green-400">Environmental</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">85/100</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">환경 경영 점수</div>
            </div>

            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">Social</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">78/100</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">사회적 책임 점수</div>
            </div>

            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-lg font-semibold text-purple-600 dark:text-purple-400">Governance</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">92/100</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">지배구조 점수</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}