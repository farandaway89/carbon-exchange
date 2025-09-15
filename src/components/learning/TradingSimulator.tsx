'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Target, Award, RefreshCw, DollarSign } from 'lucide-react';

interface SimulationStep {
  id: number;
  title: string;
  instruction: string;
  scenario: string;
  marketData: {
    credits: Array<{
      name: string;
      price: number;
      change: number;
      trend: 'up' | 'down' | 'stable';
    }>;
  };
  challenge: string;
  correctAction?: string;
}

interface TradingSimulatorProps {
  onComplete: (score: number) => void;
}

export default function TradingSimulator({ onComplete }: TradingSimulatorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [portfolio, setPortfolio] = useState({ cash: 10000, credits: {} as any });
  const [score, setScore] = useState(0);
  const [userAction, setUserAction] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  const simulationSteps: SimulationStep[] = [
    {
      id: 1,
      title: '시장 분석하기',
      instruction: '탄소배출권 시장의 현재 상황을 분석해보세요.',
      scenario: '🌍 유럽연합이 새로운 탄소세 정책을 발표했습니다. 2025년부터 탄소 배출량에 대한 세율이 50% 증가할 예정입니다.',
      marketData: {
        credits: [
          { name: '숲 복원 크레딧', price: 25.50, change: 8.2, trend: 'up' },
          { name: '재생에너지 크레딧', price: 32.80, change: 12.5, trend: 'up' },
          { name: '산업 효율화 크레딧', price: 18.90, change: -2.1, trend: 'down' },
        ]
      },
      challenge: '이 상황에서 어떤 전략을 선택하시겠습니까?',
      correctAction: 'buy_renewable'
    },
    {
      id: 2,
      title: '포트폴리오 다각화',
      instruction: '리스크를 분산하기 위해 포트폴리오를 구성해보세요.',
      scenario: '⚡ 전 세계적으로 재생에너지 투자가 급증하고 있으며, 동시에 산림 파괴 방지 프로젝트도 주목받고 있습니다.',
      marketData: {
        credits: [
          { name: '태양광 크레딧', price: 28.70, change: 5.8, trend: 'up' },
          { name: '풍력 크레딧', price: 31.20, change: 7.2, trend: 'up' },
          { name: '산림보호 크레딧', price: 22.40, change: 15.6, trend: 'up' },
        ]
      },
      challenge: '안정적인 수익을 위해 어떻게 투자하시겠습니까?',
      correctAction: 'diversify'
    },
    {
      id: 3,
      title: '시장 변동성 대응',
      instruction: '급격한 시장 변화에 대응하는 방법을 학습해보세요.',
      scenario: '📉 중국의 경제 둔화로 인해 전체 탄소 시장이 10% 하락했습니다. 하지만 일부 고품질 크레딧은 여전히 강세를 보이고 있습니다.',
      marketData: {
        credits: [
          { name: 'Gold Standard 크레딧', price: 45.20, change: 2.1, trend: 'stable' },
          { name: 'VCS 크레딧', price: 19.80, change: -8.5, trend: 'down' },
          { name: '저탄소 기술 크레딧', price: 38.90, change: -12.3, trend: 'down' },
        ]
      },
      challenge: '시장 하락 상황에서 어떤 결정을 내리시겠습니까?',
      correctAction: 'hold_quality'
    }
  ];

  const step = simulationSteps[currentStep];

  const handleAction = (action: string) => {
    setUserAction(action);

    let stepScore = 0;
    let feedbackMessage = '';

    // 액션별 점수 및 피드백 계산
    switch (action) {
      case 'buy_renewable':
        if (step.correctAction === 'buy_renewable') {
          stepScore = 100;
          feedbackMessage = '✅ 훌륭합니다! 정책 변화에 따른 재생에너지 크레딧 수요 증가를 정확히 예측했습니다.';
          setPortfolio(prev => ({
            ...prev,
            cash: prev.cash - 3280,
            credits: { ...prev.credits, renewable: (prev.credits.renewable || 0) + 100 }
          }));
        } else {
          stepScore = 50;
          feedbackMessage = '🔄 재생에너지는 좋은 선택이지만, 현재 상황에서는 다른 전략이 더 적합할 수 있습니다.';
        }
        break;

      case 'diversify':
        if (step.correctAction === 'diversify') {
          stepScore = 100;
          feedbackMessage = '🎯 완벽한 다각화 전략입니다! 여러 섹터에 분산 투자하여 리스크를 효과적으로 관리했습니다.';
          setPortfolio(prev => ({
            ...prev,
            cash: prev.cash - 8230,
            credits: {
              ...prev.credits,
              solar: 100,
              wind: 100,
              forest: 100
            }
          }));
        } else {
          stepScore = 70;
          feedbackMessage = '📊 분산투자는 항상 현명한 선택입니다.';
        }
        break;

      case 'hold_quality':
        if (step.correctAction === 'hold_quality') {
          stepScore = 100;
          feedbackMessage = '💎 훌륭한 판단입니다! 시장 하락 시에는 고품질 크레딧을 보유하는 것이 현명합니다.';
        } else {
          stepScore = 60;
          feedbackMessage = '⚠️ 시장 변동성이 클 때는 신중한 접근이 필요합니다.';
        }
        break;

      case 'sell_all':
        stepScore = 30;
        feedbackMessage = '❌ 공황 매도는 손실을 키울 수 있습니다. 시장 분석을 통한 차분한 대응이 중요합니다.';
        break;

      default:
        stepScore = 50;
        feedbackMessage = '🤔 흥미로운 접근입니다. 다른 옵션들도 고려해보세요.';
    }

    setScore(prev => prev + stepScore);
    setFeedback(feedbackMessage);

    // 2초 후 다음 단계로
    setTimeout(() => {
      if (currentStep < simulationSteps.length - 1) {
        setCurrentStep(prev => prev + 1);
        setUserAction('');
        setFeedback('');
      } else {
        setIsCompleted(true);
        onComplete(score + stepScore);
      }
    }, 3000);
  };

  const resetSimulation = () => {
    setCurrentStep(0);
    setPortfolio({ cash: 10000, credits: {} });
    setScore(0);
    setUserAction('');
    setFeedback('');
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <div className="text-center py-8">
        <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-600 mb-2">시뮬레이션 완료!</h3>
        <p className="text-lg mb-4">최종 점수: <span className="font-bold text-blue-600">{score}/300</span></p>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-green-800">
            {score >= 250 ? '🏆 탁월한 거래 전략! 전문 트레이더 수준입니다.' :
             score >= 200 ? '🌟 훌륭한 성과! 탄소 시장을 잘 이해하고 있습니다.' :
             score >= 150 ? '👍 좋은 시작! 조금 더 연습하면 전문가가 될 수 있습니다.' :
             '💪 다시 도전해보세요! 실패는 성공의 어머니입니다.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2">포트폴리오 현황</h4>
            <p className="text-sm">현금: ${portfolio.cash.toLocaleString()}</p>
            <p className="text-sm">보유 크레딧: {Object.keys(portfolio.credits).length}종</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="font-semibold text-purple-800 mb-2">학습 성과</h4>
            <p className="text-sm">시장 분석 능력: {score >= 250 ? '전문가' : score >= 150 ? '중급' : '초급'}</p>
            <p className="text-sm">리스크 관리: {score >= 200 ? '우수' : '보통'}</p>
          </div>
        </div>

        <button
          onClick={resetSimulation}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium flex items-center mx-auto"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          다시 도전하기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* 진행 상황 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">단계 {currentStep + 1} / {simulationSteps.length}</span>
          <span className="text-sm text-gray-600">점수: {score}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / simulationSteps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* 포트폴리오 상태 */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <DollarSign className="w-5 h-5 text-green-600 mr-2" />
            <span className="font-medium">현금: ${portfolio.cash.toLocaleString()}</span>
          </div>
          <div className="text-sm text-gray-600">
            보유 크레딧: {Object.keys(portfolio.credits).length}종
          </div>
        </div>
      </div>

      {/* 현재 단계 */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
        <p className="text-gray-700 mb-4">{step.instruction}</p>

        {/* 시나리오 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-yellow-800 mb-2">시장 상황</h4>
          <p className="text-yellow-700">{step.scenario}</p>
        </div>

        {/* 시장 데이터 */}
        <div className="mb-6">
          <h4 className="font-semibold mb-3">실시간 시장 데이터</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {step.marketData.credits.map((credit, index) => (
              <div key={index} className="bg-gray-50 border rounded-lg p-4">
                <h5 className="font-medium text-gray-900">{credit.name}</h5>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-bold">${credit.price}</span>
                  <div className={`flex items-center ${
                    credit.trend === 'up' ? 'text-green-600' :
                    credit.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {credit.trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> :
                     credit.trend === 'down' ? <TrendingDown className="w-4 h-4 mr-1" /> :
                     <Target className="w-4 h-4 mr-1" />}
                    <span className="text-sm">{credit.change > 0 ? '+' : ''}{credit.change}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 챌린지 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-800 mb-2">🎯 미션</h4>
          <p className="text-blue-700">{step.challenge}</p>
        </div>

        {/* 액션 버튼들 */}
        {!userAction && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStep === 0 && (
              <>
                <button
                  onClick={() => handleAction('buy_renewable')}
                  className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg text-left"
                >
                  <div className="font-medium">재생에너지 크레딧 매수</div>
                  <div className="text-sm opacity-90">정책 변화에 따른 수요 증가 예상</div>
                </button>
                <button
                  onClick={() => handleAction('wait_and_see')}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white p-4 rounded-lg text-left"
                >
                  <div className="font-medium">관망 전략</div>
                  <div className="text-sm opacity-90">시장 상황을 더 지켜본 후 결정</div>
                </button>
              </>
            )}

            {currentStep === 1 && (
              <>
                <button
                  onClick={() => handleAction('diversify')}
                  className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg text-left"
                >
                  <div className="font-medium">포트폴리오 다각화</div>
                  <div className="text-sm opacity-90">여러 종류의 크레딧에 분산 투자</div>
                </button>
                <button
                  onClick={() => handleAction('focus_solar')}
                  className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-lg text-left"
                >
                  <div className="font-medium">태양광 집중 투자</div>
                  <div className="text-sm opacity-90">가장 안정적인 한 분야에 집중</div>
                </button>
              </>
            )}

            {currentStep === 2 && (
              <>
                <button
                  onClick={() => handleAction('hold_quality')}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-left"
                >
                  <div className="font-medium">고품질 크레딧 보유</div>
                  <div className="text-sm opacity-90">Gold Standard 등 인증된 크레딧 유지</div>
                </button>
                <button
                  onClick={() => handleAction('sell_all')}
                  className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-lg text-left"
                >
                  <div className="font-medium">전량 매도</div>
                  <div className="text-sm opacity-90">손실 최소화를 위한 조기 매도</div>
                </button>
              </>
            )}
          </div>
        )}

        {/* 피드백 */}
        {feedback && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">{feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
}