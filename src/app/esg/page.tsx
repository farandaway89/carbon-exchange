'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BarChart3, TrendingUp, TrendingDown, Target, Award, Shield, Globe, CheckCircle, AlertTriangle, FileText, Download, Calendar, Users, Leaf, Building2 } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface ESGMetric {
  category: 'E' | 'S' | 'G';
  name: string;
  value: number;
  unit: string;
  target: number;
  trend: 'up' | 'down' | 'stable';
  status: 'excellent' | 'good' | 'warning' | 'poor';
  description: string;
}

interface ESGFramework {
  name: string;
  description: string;
  status: 'certified' | 'in_progress' | 'planned';
  score?: number;
  validUntil?: string;
}

const esgMetrics: ESGMetric[] = [
  // Environmental
  {
    category: 'E',
    name: '탄소배출량',
    value: 15420,
    unit: 'tCO2eq',
    target: 12000,
    trend: 'down',
    status: 'warning',
    description: '전년 대비 8% 감소, 2030 목표 달성을 위해 추가 감축 필요'
  },
  {
    category: 'E',
    name: '재생에너지 비율',
    value: 67,
    unit: '%',
    target: 80,
    trend: 'up',
    status: 'good',
    description: '태양광 및 풍력 발전 확대로 지속적 개선'
  },
  {
    category: 'E',
    name: '에너지 효율성',
    value: 92,
    unit: 'kWh/unit',
    target: 85,
    trend: 'up',
    status: 'excellent',
    description: 'AI 기반 에너지 관리 시스템 도입으로 목표 초과 달성'
  },
  {
    category: 'E',
    name: '폐기물 재활용률',
    value: 89,
    unit: '%',
    target: 95,
    trend: 'up',
    status: 'good',
    description: '순환경제 모델 적용으로 재활용률 지속 증가'
  },
  // Social
  {
    category: 'S',
    name: '직원 만족도',
    value: 4.2,
    unit: '/5.0',
    target: 4.5,
    trend: 'up',
    status: 'good',
    description: '복지 개선 및 원격근무 제도로 만족도 상승'
  },
  {
    category: 'S',
    name: '성별 다양성',
    value: 47,
    unit: '%',
    target: 50,
    trend: 'up',
    status: 'good',
    description: '여성 임직원 비율 증가, 리더십 다양성 개선'
  },
  {
    category: 'S',
    name: '안전사고 발생률',
    value: 0.8,
    unit: '건/1000명',
    target: 0.5,
    trend: 'down',
    status: 'warning',
    description: '안전교육 강화 필요, 예방 시스템 개선 중'
  },
  {
    category: 'S',
    name: '교육 투자',
    value: 2340,
    unit: '시간/년',
    target: 2000,
    trend: 'up',
    status: 'excellent',
    description: '디지털 역량 강화 교육 확대로 목표 초과 달성'
  },
  // Governance
  {
    category: 'G',
    name: '이사회 독립성',
    value: 80,
    unit: '%',
    target: 75,
    trend: 'stable',
    status: 'excellent',
    description: '독립이사 비율이 목표를 상회하여 건전한 지배구조 유지'
  },
  {
    category: 'G',
    name: '내부통제 점수',
    value: 95,
    unit: '/100',
    target: 90,
    trend: 'up',
    status: 'excellent',
    description: '리스크 관리 체계 고도화로 우수한 평가 획득'
  },
  {
    category: 'G',
    name: '컴플라이언스 교육 이수율',
    value: 100,
    unit: '%',
    target: 95,
    trend: 'stable',
    status: 'excellent',
    description: '전 직원 윤리경영 교육 완료'
  },
  {
    category: 'G',
    name: '투명성 지수',
    value: 88,
    unit: '/100',
    target: 85,
    trend: 'up',
    status: 'excellent',
    description: '정보공개 확대 및 이해관계자 소통 강화'
  }
];

const esgFrameworks: ESGFramework[] = [
  {
    name: 'GRI Standards',
    description: '글로벌 지속가능성 보고 표준',
    status: 'certified',
    score: 92,
    validUntil: '2025-12-31'
  },
  {
    name: 'TCFD',
    description: '기후변화 관련 재무정보 공시',
    status: 'certified',
    score: 88,
    validUntil: '2025-06-30'
  },
  {
    name: 'SASB Standards',
    description: '지속가능성 회계 기준위원회 표준',
    status: 'certified',
    score: 85,
    validUntil: '2025-09-30'
  },
  {
    name: 'UN Global Compact',
    description: 'UN 글로벌 콤팩트 10대 원칙',
    status: 'certified',
    validUntil: '2025-03-31'
  },
  {
    name: 'SBTi',
    description: '과학기반 탄소감축목표 이니셔티브 - 2030년 탄소중립 목표 검증 진행 중',
    status: 'in_progress'
  },
  {
    name: 'ISO 14001',
    description: '환경경영시스템 국제표준',
    status: 'certified',
    score: 94,
    validUntil: '2026-01-15'
  }
];

export default function ESGPage() {
  const [selectedCategory, setSelectedCategory] = useState<'E' | 'S' | 'G' | null>('E');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1Y');

  const timeframes = ['1M', '3M', '6M', '1Y', '3Y'];

  const getCategoryData = (category: 'E' | 'S' | 'G') => {
    return esgMetrics.filter(metric => metric.category === category);
  };

  const getCategoryScore = (category: 'E' | 'S' | 'G') => {
    const metrics = getCategoryData(category);
    const scores = metrics.map(metric => {
      const progress = Math.min(metric.value / metric.target * 100, 100);
      return progress;
    });
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  };

  const getStatusColor = (status: ESGMetric['status']) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'good': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'warning': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'poor': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: ESGMetric['status']) => {
    switch (status) {
      case 'excellent': return CheckCircle;
      case 'good': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'poor': return AlertTriangle;
      default: return CheckCircle;
    }
  };

  const getTrendIcon = (trend: ESGMetric['trend']) => {
    switch (trend) {
      case 'up': return TrendingUp;
      case 'down': return TrendingDown;
      default: return Target;
    }
  };

  const getCategoryIcon = (category: 'E' | 'S' | 'G') => {
    switch (category) {
      case 'E': return Leaf;
      case 'S': return Users;
      case 'G': return Shield;
      default: return BarChart3;
    }
  };

  const getCategoryName = (category: 'E' | 'S' | 'G') => {
    switch (category) {
      case 'E': return 'Environmental (환경)';
      case 'S': return 'Social (사회)';
      case 'G': return 'Governance (지배구조)';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
              <Building2 className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            ESG 통합 관리 솔루션
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Environment, Social, Governance 전 영역에 걸친 체계적인 ESG 경영을 지원합니다.
            국제 표준을 준수하며 탄소배출권과 연계된 통합 솔루션을 제공합니다.
          </p>
        </div>

        {/* ESG 종합 점수 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 mb-8 transition-colors">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">ESG 종합 점수</h2>
            <div className="flex justify-center items-center space-x-8">
              <div className="text-center">
                <div className="text-6xl font-bold text-green-600 dark:text-green-400">85</div>
                <div className="text-lg text-gray-600 dark:text-gray-400">종합 점수</div>
              </div>
              <div className="hidden sm:block w-px h-16 bg-gray-300 dark:bg-gray-600"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">A+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">등급</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(['E', 'S', 'G'] as const).map((category) => {
              const CategoryIcon = getCategoryIcon(category);
              const score = getCategoryScore(category);

              return (
                <div
                  key={category}
                  className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedCategory === category
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <CategoryIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900 dark:text-white">{score}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">점</div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {getCategoryName(category)}
                  </h3>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 시간 범위 선택 */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {selectedCategory ? getCategoryName(selectedCategory) : 'ESG'} 상세 지표
          </h2>
          <div className="flex space-x-2">
            {timeframes.map((timeframe) => (
              <Button
                key={timeframe}
                variant={selectedTimeframe === timeframe ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedTimeframe(timeframe)}
              >
                {timeframe}
              </Button>
            ))}
          </div>
        </div>

        {/* 상세 지표 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {selectedCategory && getCategoryData(selectedCategory).map((metric, index) => {
                const StatusIcon = getStatusIcon(metric.status);
                const TrendIcon = getTrendIcon(metric.trend);
                const progress = Math.min((metric.value / metric.target) * 100, 100);

                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {metric.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(metric.status)}`}>
                            <StatusIcon className="inline h-3 w-3 mr-1" />
                            {metric.status === 'excellent' ? '우수' :
                             metric.status === 'good' ? '양호' :
                             metric.status === 'warning' ? '주의' : '개선필요'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {metric.description}
                        </p>
                      </div>
                      <TrendIcon className={`h-6 w-6 ${
                        metric.trend === 'up' ? 'text-green-500' :
                        metric.trend === 'down' ? 'text-red-500' : 'text-gray-400'
                      }`} />
                    </div>

                    <div className="flex items-end justify-between mb-2">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">
                          {metric.value.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {metric.unit}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600 dark:text-gray-400">목표</div>
                        <div className="text-lg font-medium text-gray-900 dark:text-white">
                          {metric.target.toLocaleString()} {metric.unit}
                        </div>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${
                          progress >= 100 ? 'bg-green-500' :
                          progress >= 80 ? 'bg-blue-500' :
                          progress >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
                      <span>0</span>
                      <span>{progress.toFixed(1)}% 달성</span>
                      <span>{metric.target.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 사이드바 */}
          <div className="space-y-6">
            {/* 인증 및 프레임워크 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2 text-yellow-500" />
                인증 및 프레임워크
              </h3>
              <div className="space-y-3">
                {esgFrameworks.map((framework, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">{framework.name}</h4>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        framework.status === 'certified' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        framework.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                      }`}>
                        {framework.status === 'certified' ? '인증' :
                         framework.status === 'in_progress' ? '진행중' : '계획'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{framework.description}</p>
                    {framework.score && (
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-gray-900 dark:text-white">점수: {framework.score}</span>
                        {framework.validUntil && (
                          <span className="text-gray-600 dark:text-gray-400">~{framework.validUntil}</span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 탄소배출권 연계 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Globe className="h-5 w-5 mr-2 text-green-500" />
                탄소배출권 연계
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">연간 배출량</span>
                  <span className="font-medium text-gray-900 dark:text-white">15,420 tCO2eq</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">보유 배출권</span>
                  <span className="font-medium text-green-600 dark:text-green-400">18,200 tCO2eq</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">잉여분</span>
                  <span className="font-medium text-green-600 dark:text-green-400">+2,780 tCO2eq</span>
                </div>
                <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">탄소중립 진행률</div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">82% 달성</div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Link href="/trading">
                  <Button variant="primary" size="sm" className="w-full">
                    배출권 거래
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button variant="outline" size="sm" className="w-full">
                    시장 분석
                  </Button>
                </Link>
              </div>
            </div>

            {/* ESG 보고서 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-500" />
                ESG 보고서
              </h3>
              <div className="space-y-3">
                {[
                  { title: '2024년 연간 ESG 보고서', date: '2024-12-31', size: '2.4MB' },
                  { title: '2024 Q3 지속가능성 보고서', date: '2024-09-30', size: '1.8MB' },
                  { title: '탄소중립 로드맵 보고서', date: '2024-06-30', size: '3.1MB' }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {report.title}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {report.date} · {report.size}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Download}
                      className="ml-2"
                    >
                      다운로드
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="secondary" className="w-full mt-4">
                새 보고서 생성
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}