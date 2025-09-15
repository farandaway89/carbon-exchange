'use client';

import { useState } from 'react';
import { Leaf, Users, Shield, BarChart3, CheckCircle, X, Award } from 'lucide-react';

interface ESGQuestion {
  id: number;
  category: 'environmental' | 'social' | 'governance';
  scenario: string;
  question: string;
  options: Array<{
    id: string;
    text: string;
    score: number;
    explanation: string;
  }>;
}

interface ESGSimulatorProps {
  onComplete: (score: number) => void;
}

export default function ESGSimulator({ onComplete }: ESGSimulatorProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  const [totalScore, setTotalScore] = useState({ E: 0, S: 0, G: 0 });
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  const questions: ESGQuestion[] = [
    {
      id: 1,
      category: 'environmental',
      scenario: '🏭 귀하의 회사는 제조업체로, 연간 탄소 배출량이 10,000톤입니다.',
      question: '탄소 배출량을 줄이기 위한 최우선 전략은 무엇입니까?',
      options: [
        {
          id: 'a',
          text: '재생에너지로 100% 전환 (3년 계획)',
          score: 100,
          explanation: '✅ 탁월한 선택! 재생에너지 전환은 근본적인 탄소 배출 감소 방법입니다.'
        },
        {
          id: 'b',
          text: '에너지 효율성 개선 (20% 절약)',
          score: 80,
          explanation: '👍 좋은 시작입니다. 효율성 개선과 함께 재생에너지 전환을 고려해보세요.'
        },
        {
          id: 'c',
          text: '탄소배출권 구매로 상쇄',
          score: 40,
          explanation: '⚠️ 상쇄는 임시방편입니다. 근본적인 배출 감소가 더 중요합니다.'
        },
        {
          id: 'd',
          text: '현재 상태 유지',
          score: 0,
          explanation: '❌ 기후 위기 시대에 변화 없는 현상 유지는 적절하지 않습니다.'
        }
      ]
    },
    {
      id: 2,
      category: 'social',
      scenario: '👥 회사 직원 1000명 중 관리직 여성 비율이 15%입니다.',
      question: '성별 다양성을 개선하기 위한 가장 효과적인 방법은?',
      options: [
        {
          id: 'a',
          text: '멘토링 프로그램과 리더십 개발 투자',
          score: 100,
          explanation: '🌟 완벽합니다! 체계적인 육성과 지원이 지속가능한 변화를 만듭니다.'
        },
        {
          id: 'b',
          text: '채용 시 여성 우대 정책',
          score: 70,
          explanation: '👍 도움이 되지만, 육성과 승진 기회 확대도 함께 필요합니다.'
        },
        {
          id: 'c',
          text: '목표 수치만 설정',
          score: 30,
          explanation: '📊 목표는 좋지만 구체적인 실행 계획이 더 중요합니다.'
        },
        {
          id: 'd',
          text: '자연스러운 변화 기대',
          score: 10,
          explanation: '⏰ 적극적인 개입 없이는 변화가 매우 느립니다.'
        }
      ]
    },
    {
      id: 3,
      category: 'governance',
      scenario: '🏛️ 이사회에서 새로운 CEO 선임을 논의하고 있습니다.',
      question: '투명하고 공정한 선임 과정을 위해 가장 중요한 요소는?',
      options: [
        {
          id: 'a',
          text: '외부 전문기관의 독립적 평가',
          score: 100,
          explanation: '🎯 훌륭합니다! 독립성과 객관성이 좋은 지배구조의 핵심입니다.'
        },
        {
          id: 'b',
          text: '이사회 내 공개 투표',
          score: 80,
          explanation: '👍 투명성은 좋지만 전문적 평가도 함께 고려해보세요.'
        },
        {
          id: 'c',
          text: '대주주의 의견 우선 반영',
          score: 40,
          explanation: '⚖️ 대주주 의견도 중요하지만 모든 이해관계자를 고려해야 합니다.'
        },
        {
          id: 'd',
          text: '현 CEO의 추천',
          score: 20,
          explanation: '🔄 이해충돌 가능성이 있어 독립적 절차가 더 적절합니다.'
        }
      ]
    },
    {
      id: 4,
      category: 'environmental',
      scenario: '🌊 회사 주변 지역에서 수질 오염 문제가 제기되었습니다.',
      question: '즉시 취해야 할 대응 방안은?',
      options: [
        {
          id: 'a',
          text: '즉시 조사팀 구성, 투명한 정보 공개',
          score: 100,
          explanation: '🌟 완벽한 대응! 투명성과 적극적 해결 의지를 보여줍니다.'
        },
        {
          id: 'b',
          text: '내부 점검 후 필요시 조치',
          score: 60,
          explanation: '🔍 내부 점검도 중요하지만 외부 전문가 참여가 더 신뢰성 있습니다.'
        },
        {
          id: 'c',
          text: '법적 검토 후 최소한 대응',
          score: 30,
          explanation: '⚖️ 법적 의무만 이행하는 것은 부족합니다. 적극적 환경 보호가 필요합니다.'
        },
        {
          id: 'd',
          text: '문제 부인 및 반박 자료 제출',
          score: 0,
          explanation: '❌ 부인보다는 사실 확인과 해결에 집중하는 것이 바람직합니다.'
        }
      ]
    },
    {
      id: 5,
      category: 'social',
      scenario: '📚 지역 사회에서 교육 기회 부족 문제가 심각합니다.',
      question: '회사의 사회적 기여 방안으로 가장 효과적인 것은?',
      options: [
        {
          id: 'a',
          text: '장기 교육 센터 설립 및 직업 훈련',
          score: 100,
          explanation: '🏫 훌륭합니다! 지속가능한 사회적 가치 창출의 모범 사례입니다.'
        },
        {
          id: 'b',
          text: '장학금 지원 프로그램',
          score: 80,
          explanation: '💰 좋은 지원이지만 더 포괄적인 교육 기회 제공을 고려해보세요.'
        },
        {
          id: 'c',
          text: '일회성 교육용품 기부',
          score: 40,
          explanation: '📦 도움이 되지만 지속가능한 장기 계획이 더 효과적입니다.'
        },
        {
          id: 'd',
          text: '정부 정책에 맡김',
          score: 10,
          explanation: '🏛️ 기업의 사회적 책임을 적극적으로 실행하는 것이 중요합니다.'
        }
      ]
    }
  ];

  const question = questions[currentQuestion];

  const handleAnswer = (optionId: string) => {
    const option = question.options.find(opt => opt.id === optionId);
    if (!option) return;

    setSelectedAnswer(optionId);
    setAnswers(prev => ({ ...prev, [currentQuestion]: optionId }));

    // 점수 업데이트
    setTotalScore(prev => ({
      ...prev,
      [question.category === 'environmental' ? 'E' :
       question.category === 'social' ? 'S' : 'G']: prev[question.category === 'environmental' ? 'E' :
                                                          question.category === 'social' ? 'S' : 'G'] + option.score
    }));

    setShowExplanation(true);

    // 2초 후 다음 질문 또는 완료
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer('');
        setShowExplanation(false);
      } else {
        setIsCompleted(true);
        const finalScore = Math.round((totalScore.E + totalScore.S + totalScore.G + option.score) / 5);
        onComplete(finalScore);
      }
    }, 3000);
  };

  const resetSimulation = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setTotalScore({ E: 0, S: 0, G: 0 });
    setShowExplanation(false);
    setSelectedAnswer('');
    setIsCompleted(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'environmental': return <Leaf className="w-5 h-5 text-green-600" />;
      case 'social': return <Users className="w-5 h-5 text-blue-600" />;
      case 'governance': return <Shield className="w-5 h-5 text-purple-600" />;
      default: return <BarChart3 className="w-5 h-5" />;
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'environmental': return '환경 (E)';
      case 'social': return '사회 (S)';
      case 'governance': return '지배구조 (G)';
      default: return 'ESG';
    }
  };

  if (isCompleted) {
    const averageScore = Math.round((totalScore.E + totalScore.S + totalScore.G) / 3);

    return (
      <div className="text-center py-8">
        <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-600 mb-2">ESG 평가 완료!</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <Leaf className="w-6 h-6 text-green-600 mr-2" />
              <span className="font-semibold">환경 (E)</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{totalScore.E}/200</div>
            <div className="text-sm text-gray-600">
              {totalScore.E >= 160 ? '우수' : totalScore.E >= 120 ? '양호' : totalScore.E >= 80 ? '보통' : '개선필요'}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <Users className="w-6 h-6 text-blue-600 mr-2" />
              <span className="font-semibold">사회 (S)</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{totalScore.S}/200</div>
            <div className="text-sm text-gray-600">
              {totalScore.S >= 160 ? '우수' : totalScore.S >= 120 ? '양호' : totalScore.S >= 80 ? '보통' : '개선필요'}
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <Shield className="w-6 h-6 text-purple-600 mr-2" />
              <span className="font-semibold">지배구조 (G)</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">{totalScore.G}/100</div>
            <div className="text-sm text-gray-600">
              {totalScore.G >= 80 ? '우수' : totalScore.G >= 60 ? '양호' : totalScore.G >= 40 ? '보통' : '개선필요'}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 border rounded-lg p-6 mb-6">
          <h4 className="text-lg font-semibold mb-2">종합 ESG 점수</h4>
          <div className="text-3xl font-bold text-gray-800 mb-2">{averageScore}/100</div>
          <p className="text-gray-600">
            {averageScore >= 80 ? '🏆 ESG 경영의 모범 사례! 지속가능한 경영을 실천하고 있습니다.' :
             averageScore >= 60 ? '🌟 양호한 ESG 성과! 일부 영역의 개선으로 더 발전할 수 있습니다.' :
             averageScore >= 40 ? '💪 ESG 경영의 기초를 다지고 있습니다. 지속적인 개선이 필요합니다.' :
             '🚀 ESG 경영 도입이 시급합니다. 체계적인 계획 수립부터 시작하세요.'}
          </p>
        </div>

        <button
          onClick={resetSimulation}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium"
        >
          다시 평가하기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* 진행률 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">질문 {currentQuestion + 1} / {questions.length}</span>
          <div className="flex items-center">
            {getCategoryIcon(question.category)}
            <span className="text-sm ml-2">{getCategoryName(question.category)}</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* ESG 점수 현황 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <Leaf className="w-5 h-5 text-green-600 mx-auto mb-1" />
          <div className="text-sm font-medium">E: {totalScore.E}</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
          <div className="text-sm font-medium">S: {totalScore.S}</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
          <Shield className="w-5 h-5 text-purple-600 mx-auto mb-1" />
          <div className="text-sm font-medium">G: {totalScore.G}</div>
        </div>
      </div>

      {/* 질문 */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* 시나리오 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-yellow-800 mb-2">상황</h4>
          <p className="text-yellow-700">{question.scenario}</p>
        </div>

        {/* 질문 */}
        <h3 className="text-xl font-bold text-gray-900 mb-6">{question.question}</h3>

        {/* 선택지 */}
        {!showExplanation && (
          <div className="space-y-3">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
              >
                <div className="flex items-start">
                  <div className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-sm font-medium">{option.id.toUpperCase()}</span>
                  </div>
                  <span className="text-gray-800">{option.text}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* 선택된 답안과 설명 */}
        {showExplanation && selectedAnswer && (
          <div className="space-y-4">
            {question.options.map((option) => (
              <div
                key={option.id}
                className={`p-4 border rounded-lg ${
                  option.id === selectedAnswer
                    ? option.score >= 80
                      ? 'border-green-500 bg-green-50'
                      : option.score >= 60
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-start">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5 ${
                    option.id === selectedAnswer
                      ? option.score >= 80
                        ? 'bg-green-600 text-white'
                        : option.score >= 60
                        ? 'bg-yellow-600 text-white'
                        : 'bg-red-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {option.id === selectedAnswer ? (
                      option.score >= 80 ? <CheckCircle className="w-4 h-4" /> : <X className="w-4 h-4" />
                    ) : (
                      <span className="text-xs font-medium">{option.id.toUpperCase()}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-800 mb-1">{option.text}</div>
                    {option.id === selectedAnswer && (
                      <div className={`text-sm ${
                        option.score >= 80 ? 'text-green-700' :
                        option.score >= 60 ? 'text-yellow-700' : 'text-red-700'
                      }`}>
                        {option.explanation}
                      </div>
                    )}
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {option.score}점
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}