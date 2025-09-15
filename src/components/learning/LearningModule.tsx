'use client';

import { useState } from 'react';
import { ArrowLeft, Award, BookOpen, Target } from 'lucide-react';
import TradingSimulator from './TradingSimulator';
import ESGSimulator from './ESGSimulator';

interface LearningModuleProps {
  moduleId: string;
  moduleTitle: string;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function LearningModule({ moduleId, moduleTitle, onComplete, onBack }: LearningModuleProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleModuleComplete = (score: number) => {
    setFinalScore(score);
    setIsCompleted(true);
    onComplete(score);
  };

  const getModuleDescription = (id: string) => {
    switch (id) {
      case '1':
        return {
          title: '탄소배출권 기초',
          description: '실제 탄소 시장 상황을 경험하며 거래 전략을 학습합니다.',
          type: 'trading'
        };
      case '2':
        return {
          title: 'ESG와 지속가능성',
          description: 'ESG 의사결정 시뮬레이션을 통해 지속가능경영을 학습합니다.',
          type: 'esg'
        };
      case '3':
        return {
          title: '블록체인 기술',
          description: '블록체인 기반 탄소 거래 시스템을 시각화하여 학습합니다.',
          type: 'blockchain'
        };
      case '4':
        return {
          title: '거래 전략',
          description: '고급 거래 전략과 리스크 관리를 시뮬레이션으로 학습합니다.',
          type: 'advanced_trading'
        };
      default:
        return {
          title: '기본 학습',
          description: '기본적인 탄소 시장 지식을 학습합니다.',
          type: 'basic'
        };
    }
  };

  const moduleInfo = getModuleDescription(moduleId);

  const renderSimulator = () => {
    switch (moduleInfo.type) {
      case 'trading':
      case 'advanced_trading':
        return <TradingSimulator onComplete={handleModuleComplete} />;
      case 'esg':
        return <ESGSimulator onComplete={handleModuleComplete} />;
      case 'blockchain':
        return (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">블록체인 시뮬레이터</h3>
            <p className="text-gray-500 mb-6">곧 출시 예정인 고급 블록체인 학습 모듈입니다.</p>
            <button
              onClick={() => handleModuleComplete(85)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              미리보기 완료 (85점)
            </button>
          </div>
        );
      default:
        return (
          <div className="text-center py-16">
            <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">기본 학습 모듈</h3>
            <p className="text-gray-500 mb-6">기본적인 탄소 시장 개념을 학습합니다.</p>
            <button
              onClick={() => handleModuleComplete(75)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
            >
              기본 학습 완료 (75점)
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 헤더 */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            학습센터로 돌아가기
          </button>
        </div>

        {/* 모듈 정보 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <div className="bg-green-100 p-3 rounded-lg mr-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{moduleInfo.title}</h1>
              <p className="text-gray-600">{moduleInfo.description}</p>
            </div>
          </div>

          {isCompleted && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
              <Award className="w-6 h-6 text-green-600 mr-3" />
              <div>
                <div className="font-semibold text-green-800">학습 완료!</div>
                <div className="text-sm text-green-600">획득 점수: {finalScore}점</div>
              </div>
            </div>
          )}
        </div>

        {/* 시뮬레이터 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {renderSimulator()}
        </div>
      </div>
    </div>
  );
}