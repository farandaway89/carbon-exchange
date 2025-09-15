'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, PlayCircle, BookOpen, Calculator, TrendingUp, Shield } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  content: React.ReactNode;
  actionRequired?: boolean;
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: 1,
    title: '탄소배출권 거래소에 오신 것을 환영합니다',
    description: '지속가능한 미래를 위한 첫 걸음을 함께 시작하세요.',
    content: (
      <div className="text-center py-8">
        <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
          <PlayCircle className="h-12 w-12 text-white" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          탄소중립의 새로운 시대
        </h3>
        <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
          블록체인 기술로 투명하고 안전한 탄소배출권 거래를 경험하세요.
          ESG 경영의 새로운 표준을 함께 만들어갑니다.
        </p>
      </div>
    )
  },
  {
    id: 2,
    title: '탄소배출권이란 무엇인가요?',
    description: '기본 개념부터 차근차근 알아보세요.',
    content: (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
            탄소배출권 (Carbon Credit)
          </h4>
          <p className="text-green-700 dark:text-green-300">
            온실가스 1톤(CO2 등가량)을 배출할 수 있는 권리를 의미합니다.
            기업이나 개인이 정해진 배출량보다 적게 배출하거나, 탄소 흡수 프로젝트를 통해 얻을 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
              <h5 className="font-medium text-blue-800 dark:text-blue-200">규제 시장</h5>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              정부가 설정한 배출권거래제(EU ETS, 한국 K-ETS 등)
            </p>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <BookOpen className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-2" />
              <h5 className="font-medium text-purple-800 dark:text-purple-200">자발적 시장</h5>
            </div>
            <p className="text-sm text-purple-700 dark:text-purple-300">
              기업이 자발적으로 참여하는 탄소상쇄 시장(VCM)
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: '우리 플랫폼의 특징',
    description: '블록체인 기술로 구현된 차세대 거래 시스템을 알아보세요.',
    content: (
      <div className="space-y-4">
        {[
          {
            icon: Shield,
            title: '블록체인 보안',
            description: '스마트 컨트랙트로 투명하고 안전한 거래 보장',
            color: 'bg-green-500'
          },
          {
            icon: TrendingUp,
            title: '실시간 가격',
            description: '시장 데이터 기반의 실시간 탄소배출권 가격 정보',
            color: 'bg-blue-500'
          },
          {
            icon: Check,
            title: '국제 인증',
            description: 'VCS, Gold Standard 등 국제 기준을 준수하는 검증된 크레딧',
            color: 'bg-purple-500'
          },
          {
            icon: Calculator,
            title: 'ESG 통합',
            description: 'ESG 경영 데이터와 연동된 종합적인 환경 관리',
            color: 'bg-orange-500'
          }
        ].map((feature, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className={`${feature.color} p-2 rounded-lg flex-shrink-0`}>
              <feature.icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h5 className="font-medium text-gray-900 dark:text-white">{feature.title}</h5>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 4,
    title: '투자자 유형을 선택하세요',
    description: '맞춤형 서비스 제공을 위해 투자 경험을 알려주세요.',
    content: (
      <div className="space-y-4">
        {[
          {
            type: 'beginner',
            title: '초보자',
            description: '탄소배출권 거래가 처음이에요',
            features: ['기본 가이드 제공', '단계별 학습 콘텐츠', '리스크 관리 도구']
          },
          {
            type: 'intermediate',
            title: '중급자',
            description: 'ESG나 환경 투자 경험이 있어요',
            features: ['시장 분석 리포트', '포트폴리오 최적화', '고급 차트 도구']
          },
          {
            type: 'expert',
            title: '전문가',
            description: '탄소시장에 대한 전문 지식이 있어요',
            features: ['API 접근', '대량 거래 도구', '전문가 네트워크']
          },
          {
            type: 'institutional',
            title: '기관투자자',
            description: '기업이나 기관에서 투자해요',
            features: ['전담 계정매니저', '맞춤형 리포팅', 'ESG 통합 솔루션']
          }
        ].map((investorType, index) => (
          <div
            key={index}
            className="border-2 border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:border-green-500 dark:hover:border-green-400 cursor-pointer transition-colors"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h5 className="font-semibold text-gray-900 dark:text-white">{investorType.title}</h5>
                <p className="text-sm text-gray-600 dark:text-gray-400">{investorType.description}</p>
              </div>
              <input
                type="radio"
                name="investorType"
                value={investorType.type}
                className="h-4 w-4 text-green-600 border-gray-300 focus:ring-green-500"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {investorType.features.map((feature, featureIndex) => (
                <span
                  key={featureIndex}
                  className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
    actionRequired: true
  },
  {
    id: 5,
    title: '관심 분야를 선택하세요',
    description: '맞춤형 콘텐츠와 알림을 받기 위해 관심 분야를 선택해주세요.',
    content: (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { name: '재생에너지', icon: '🔋', description: '태양광, 풍력 등' },
          { name: '산림보전', icon: '🌲', description: 'REDD+ 프로젝트' },
          { name: '에너지효율', icon: '💡', description: '건물, 산업 효율화' },
          { name: '바이오매스', icon: '🌱', description: '생체연료, 바이오가스' },
          { name: '탄소포집', icon: '🏭', description: 'CCS, CCUS 기술' },
          { name: '농업', icon: '🚜', description: '지속가능한 농업' },
          { name: '교통', icon: '🚗', description: '전기차, 대중교통' },
          { name: '폐기물', icon: '♻️', description: '재활용, 폐기물 처리' },
          { name: '해양', icon: '🌊', description: '블루카본 프로젝트' }
        ].map((interest, index) => (
          <div
            key={index}
            className="border-2 border-gray-200 dark:border-gray-600 rounded-lg p-4 text-center hover:border-green-500 dark:hover:border-green-400 cursor-pointer transition-colors"
          >
            <div className="text-2xl mb-2">{interest.icon}</div>
            <h5 className="font-medium text-gray-900 dark:text-white text-sm">{interest.name}</h5>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{interest.description}</p>
            <input
              type="checkbox"
              className="mt-2 h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
            />
          </div>
        ))}
      </div>
    ),
    actionRequired: true
  },
  {
    id: 6,
    title: '시작할 준비가 완료되었습니다',
    description: '이제 탄소배출권 거래를 시작해보세요!',
    content: (
      <div className="text-center py-8">
        <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
          <Check className="h-12 w-12 text-white" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          온보딩 완료!
        </h3>
        <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed mb-8">
          탄소배출권 거래의 모든 기능을 사용할 수 있습니다.
          언제든지 도움이 필요하시면 고객지원팀에 문의하세요.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
            <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 dark:text-white">거래 시작</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">첫 탄소배출권 구매</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4">
            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 dark:text-white">학습 센터</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">전문 지식 습득</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-4">
            <Calculator className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 dark:text-white">탄소 계산</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">발자국 측정</p>
          </div>
        </div>
      </div>
    )
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCompletedSteps(prev => [...prev, currentStep]);
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    if (stepIndex <= completedSteps.length) {
      setCurrentStep(stepIndex);
    }
  };

  const isLastStep = currentStep === onboardingSteps.length - 1;
  const canProceed = !onboardingSteps[currentStep]?.actionRequired || true; // 실제로는 폼 검증 로직 필요

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {onboardingSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                    index === currentStep
                      ? 'bg-green-600 text-white'
                      : completedSteps.includes(index)
                      ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                      : 'bg-gray-200 text-gray-400 dark:bg-gray-700 dark:text-gray-500'
                  }`}
                  onClick={() => handleStepClick(index)}
                >
                  {completedSteps.includes(index) ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                {index < onboardingSteps.length - 1 && (
                  <div className={`w-12 sm:w-16 h-1 mx-2 ${
                    completedSteps.includes(index)
                      ? 'bg-green-600'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 transition-colors">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {onboardingSteps[currentStep].title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              {onboardingSteps[currentStep].description}
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {onboardingSteps[currentStep].content}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            icon={ChevronLeft}
          >
            이전
          </Button>

          <span className="text-sm text-gray-500 dark:text-gray-400">
            {currentStep + 1} / {onboardingSteps.length}
          </span>

          {isLastStep ? (
            <Button
              variant="primary"
              className="px-8"
              onClick={() => window.location.href = '/dashboard'}
            >
              시작하기
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!canProceed}
              icon={ChevronRight}
              iconPosition="right"
            >
              다음
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}