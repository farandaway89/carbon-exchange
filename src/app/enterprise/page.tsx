'use client';

import { useState } from 'react';
import { Building2, TrendingUp, Shield, Zap, Users, BarChart3, Globe, CheckCircle, Phone, Mail, Calendar, ArrowRight, Star, Award } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface EnterprisePlan {
  name: string;
  description: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

interface CaseStudy {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
  }[];
  quote: string;
  executive: string;
  logo?: string;
}

interface EnterpriseFeature {
  title: string;
  description: string;
  icon: any;
  benefits: string[];
}

const enterprisePlans: EnterprisePlan[] = [
  {
    name: 'Professional',
    description: '중견기업을 위한 전문 솔루션',
    price: '월 $2,500',
    features: [
      '월 최대 100,000 tCO2eq 거래',
      '전담 계정 매니저',
      'API 통합 지원',
      '24/7 고객 지원',
      '맞춤형 리포팅',
      '규제 준수 자동화',
      '포트폴리오 최적화 도구'
    ]
  },
  {
    name: 'Enterprise',
    description: '대기업을 위한 종합 플랫폼',
    price: '월 $7,500',
    recommended: true,
    features: [
      '무제한 거래 볼륨',
      '전담 성공 팀',
      '고급 API 및 SDK',
      'SLA 99.9% 보장',
      '실시간 시장 데이터',
      '맞춤형 대시보드',
      '멀티 엔터티 관리',
      '고급 분석 및 예측',
      '화이트라벨 솔루션',
      '온사이트 교육 및 지원'
    ]
  },
  {
    name: 'Global Corporation',
    description: '글로벌 대기업 맞춤형 솔루션',
    price: '맞춤형 가격',
    features: [
      'Enterprise 모든 기능',
      '글로벌 멀티리전 지원',
      '전용 클라우드 인프라',
      '컴플라이언스 자동화',
      'ESG 통합 플랫폼',
      '블록체인 프라이빗 네트워크',
      '24/7 전담 지원팀',
      '맞춤형 개발',
      '전략 컨설팅 서비스'
    ]
  }
];

const caseStudies: CaseStudy[] = [
  {
    company: 'TechCorp Global',
    industry: '기술',
    challenge: '전 세계 50여 개국에 분산된 데이터센터의 탄소배출량 통합 관리와 탄소중립 목표 달성',
    solution: '글로벌 멀티리전 플랫폼을 통한 실시간 배출량 모니터링 및 자동화된 배출권 거래 시스템 구축',
    results: [
      { metric: '탄소배출 감축', value: '35%' },
      { metric: '운영 비용 절감', value: '$2.8M' },
      { metric: '거래 효율성 향상', value: '78%' }
    ],
    quote: 'Carbon Exchange의 솔루션으로 복잡한 글로벌 탄소관리가 단순해졌습니다. 이제 우리는 2030년 탄소중립 목표를 자신있게 달성할 수 있습니다.',
    executive: 'Sarah Johnson, Chief Sustainability Officer'
  },
  {
    company: 'Manufacturing Plus',
    industry: '제조업',
    challenge: 'EU ETS 및 K-ETS 이중 규제 환경에서의 복잡한 컴플라이언스 관리',
    solution: '멀티 규제 자동화 시스템과 실시간 컴플라이언스 모니터링 대시보드 도입',
    results: [
      { metric: '컴플라이언스 비용 절감', value: '42%' },
      { metric: '리포팅 시간 단축', value: '85%' },
      { metric: '감사 준비 시간', value: '90% 단축' }
    ],
    quote: '규제 준수가 더 이상 부담이 아닙니다. 자동화된 시스템 덕분에 우리는 핵심 비즈니스에 집중할 수 있게 되었습니다.',
    executive: 'Michael Chen, VP of Operations'
  },
  {
    company: 'GreenEnergy Solutions',
    industry: '재생에너지',
    challenge: '다양한 재생에너지 프로젝트에서 발생하는 탄소크레딧의 효율적 판매 및 수익 최적화',
    solution: 'AI 기반 가격 예측 시스템과 자동 거래 알고리즘을 통한 수익 최적화 전략',
    results: [
      { metric: '판매 수익 증대', value: '28%' },
      { metric: '거래 시간 단축', value: '65%' },
      { metric: '시장 기회 포착', value: '3배 향상' }
    ],
    quote: 'AI 기반 거래 시스템으로 시장의 미세한 변화도 놓치지 않고 최적의 수익을 창출하고 있습니다.',
    executive: 'David Park, Chief Revenue Officer'
  }
];

const enterpriseFeatures: EnterpriseFeature[] = [
  {
    title: '대량 거래 최적화',
    description: '기업 규모의 대량 거래를 위한 전문 도구와 최적화된 가격 매칭',
    icon: TrendingUp,
    benefits: [
      '대량 거래 시 최적화된 가격 매칭',
      '분할 주문을 통한 시장 영향 최소화',
      '실시간 유동성 모니터링',
      '거래 전략 자동화 도구'
    ]
  },
  {
    title: '엔터프라이즈 보안',
    description: '금융 수준의 보안과 기업 표준 준수',
    icon: Shield,
    benefits: [
      'SOC 2 Type II 인증',
      '멀티팩터 인증 (MFA)',
      '역할 기반 접근 제어',
      '감사 로그 및 모니터링'
    ]
  },
  {
    title: '고성능 API',
    description: '기업 시스템과의 원활한 통합을 위한 고성능 API',
    icon: Zap,
    benefits: [
      '99.9% 업타임 SLA',
      '지연 시간 < 50ms',
      'RESTful 및 GraphQL 지원',
      '실시간 웹소켓 연결'
    ]
  },
  {
    title: '전담 지원팀',
    description: '24/7 전문가 지원과 맞춤형 서비스',
    icon: Users,
    benefits: [
      '전담 계정 매니저',
      '기술 지원 전문팀',
      '온보딩 및 교육 프로그램',
      '정기 비즈니스 리뷰'
    ]
  },
  {
    title: '고급 분석',
    description: 'AI 기반 예측 분석과 맞춤형 인사이트',
    icon: BarChart3,
    benefits: [
      '머신러닝 기반 가격 예측',
      '포트폴리오 최적화 권고',
      '리스크 분석 및 경고',
      '맞춤형 대시보드'
    ]
  },
  {
    title: '글로벌 규제 준수',
    description: '전 세계 탄소시장 규제를 자동으로 준수',
    icon: Globe,
    benefits: [
      '다중 규제 프레임워크 지원',
      '자동 컴플라이언스 체크',
      '규제 업데이트 실시간 반영',
      '감사 지원 도구'
    ]
  }
];

export default function EnterprisePage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              기업용 탄소배출권 거래 솔루션
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Fortune 500 기업들이 선택한 엔터프라이즈급 탄소배출권 거래 플랫폼.
              대량 거래부터 글로벌 규제 준수까지 모든 것을 한 곳에서 해결하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setShowContactForm(true)}
                className="bg-white text-blue-900 hover:bg-gray-100"
              >
                전문가 상담 예약
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-900"
              >
                데모 요청
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 고객 로고 섹션 */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              전 세계 선도 기업들이 신뢰하는 파트너
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-center h-16 bg-gray-200 dark:bg-gray-700 rounded-lg">
                  <Building2 className="h-8 w-8 text-gray-500" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 주요 기능 섹션 */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              엔터프라이즈 전용 기능
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              대기업의 복잡한 요구사항을 충족하는 고급 기능들
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enterpriseFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 transition-colors hover:shadow-md"
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg mr-4">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 요금제 섹션 */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              엔터프라이즈 요금제
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              규모와 요구사항에 맞는 맞춤형 솔루션
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {enterprisePlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 transition-colors relative ${
                  plan.recommended ? 'ring-2 ring-blue-500 scale-105' : ''
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                      추천
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {plan.description}
                  </p>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                    {plan.price}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.recommended ? 'primary' : 'outline'}
                  className="w-full"
                  onClick={() => setShowContactForm(true)}
                >
                  문의하기
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* 성공 사례 섹션 */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              고객 성공 사례
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              실제 기업들이 달성한 놀라운 성과들
            </p>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg mr-3">
                        <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {study.company}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {study.industry}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">도전 과제</h4>
                        <p className="text-gray-700 dark:text-gray-300">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">솔루션</h4>
                        <p className="text-gray-700 dark:text-gray-300">{study.solution}</p>
                      </div>
                    </div>

                    <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700 dark:text-gray-300 mb-2">
                      &ldquo;{study.quote}&rdquo;
                    </blockquote>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      — {study.executive}
                    </p>
                  </div>

                  <div className="lg:col-span-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4">달성 성과</h4>
                    <div className="space-y-4">
                      {study.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            {result.value}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {result.metric}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-4xl font-bold mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-xl mb-8 opacity-90">
            전문가와의 1:1 상담을 통해 귀하의 비즈니스에 최적화된 솔루션을 찾아보세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowContactForm(true)}
              className="bg-white text-blue-600 hover:bg-gray-100"
              icon={Phone}
            >
              전화 상담 예약
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-600"
              icon={Mail}
            >
              이메일 문의
            </Button>
          </div>
        </section>
      </main>

      {/* 간단한 연락처 모달 (실제로는 더 복잡한 폼이 될 것) */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              전문가 상담 예약
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              전담 전문가가 귀하의 요구사항을 자세히 상담해드립니다.
            </p>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="회사명"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="email"
                placeholder="이메일"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="tel"
                placeholder="연락처"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <textarea
                placeholder="요구사항을 간단히 설명해 주세요"
                rows={3}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                variant="primary"
                className="flex-1"
              >
                상담 예약
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowContactForm(false)}
                className="flex-1"
              >
                취소
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}