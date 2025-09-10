'use client';

import Link from 'next/link';
import { ArrowLeft, Globe, BookOpen, Users, Shield, TrendingUp, CheckCircle, ExternalLink } from 'lucide-react';

interface LearnSection {
  title: string;
  description: string;
  icon: React.ReactNode;
  topics: string[];
}

const learningSections: LearnSection[] = [
  {
    title: '탄소배출권 기초',
    description: '탄소배출권의 개념과 작동 원리를 이해해보세요',
    icon: <BookOpen className="h-6 w-6" />,
    topics: [
      '탄소배출권이란 무엇인가?',
      '탄소 시장의 종류 (의무시장 vs 자발적 시장)',
      '탄소 크레딧 생성 과정',
      '국제 탄소 표준 (VCS, Gold Standard 등)'
    ]
  },
  {
    title: 'ESG와 지속가능성',
    description: 'ESG 경영과 탄소배출권의 관계를 학습하세요',
    icon: <Users className="h-6 w-6" />,
    topics: [
      'ESG 경영의 중요성',
      '환경(E) 지표 측정 방법',
      '사회적 책임(S) 활동',
      '지배구조(G) 투명성'
    ]
  },
  {
    title: '블록체인 기술',
    description: '블록체인이 탄소 시장에 미치는 영향을 알아보세요',
    icon: <Shield className="h-6 w-6" />,
    topics: [
      '블록체인 기반 탄소 거래의 장점',
      '스마트 컨트랙트 활용',
      '투명성과 추적성 확보',
      '중개 비용 절감 효과'
    ]
  },
  {
    title: '거래 전략',
    description: '효과적인 탄소배출권 거래 전략을 배워보세요',
    icon: <TrendingUp className="h-6 w-6" />,
    topics: [
      '시장 분석 방법',
      '포트폴리오 다각화',
      '리스크 관리',
      '장기 투자 전략'
    ]
  }
];

const faqItems = [
  {
    question: '탄소배출권은 어떻게 생성되나요?',
    answer: '탄소배출권은 검증된 탄소 감축 프로젝트(재생에너지, 산림보전, 에너지 효율 개선 등)를 통해 생성됩니다. 독립적인 검증 기관이 실제 감축량을 확인한 후 크레딧을 발행합니다.'
  },
  {
    question: '블록체인을 사용하는 이유는 무엇인가요?',
    answer: '블록체인 기술을 통해 거래의 투명성을 보장하고, 중복 계산을 방지하며, 거래 비용을 절감할 수 있습니다. 또한 모든 거래 기록이 불변하게 저장되어 신뢰성을 확보합니다.'
  },
  {
    question: 'ESG 점수는 어떻게 계산되나요?',
    answer: 'ESG 점수는 환경(E), 사회(S), 지배구조(G) 각 영역의 다양한 지표를 종합적으로 평가하여 산출됩니다. 국제 표준 프레임워크(GRI, SASB 등)를 따라 객관적으로 측정됩니다.'
  },
  {
    question: '거래 수수료는 어떻게 되나요?',
    answer: '플랫폼 거래 수수료는 거래금액의 0.25%입니다. 기존 중개업체 대비 약 80% 절감된 수수료로, 블록체인 기술을 통한 효율성 향상의 결과입니다.'
  }
];

export default function LearnPage() {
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
              <h1 className="text-2xl font-bold text-gray-900">학습 센터</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
            탄소배출권 거래의 모든 것
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            탄소배출권, ESG, 블록체인의 기초부터 고급 거래 전략까지
            전문가가 엄선한 학습 자료로 시작하세요
          </p>
          
          <div className="bg-blue-50 rounded-lg p-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-lg font-semibold text-blue-900">
                왜 탄소배출권 거래가 중요한가요?
              </h3>
            </div>
            <p className="text-blue-800">
              2030년까지 전 세계 탄소배출량을 45% 줄여야 하는 상황에서, 
              탄소배출권 시장은 연간 1,000억 달러 규모로 성장하고 있습니다.
              기업들은 탄소중립 달성을 위해 효율적인 탄소 관리가 필수가 되었습니다.
            </p>
          </div>
        </div>

        {/* Learning Sections */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">학습 분야</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {learningSections.map((section, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-green-100 rounded-lg text-green-600 mr-4">
                    {section.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{section.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-6">{section.description}</p>
                
                <ul className="space-y-3">
                  {section.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{topic}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium">
                  학습 시작하기
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Start Guide */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">빠른 시작 가이드</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">계정 설정</h3>
              <p className="text-gray-600 text-sm">지갑을 연결하고 KYC 인증을 완료하세요</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">시장 분석</h3>
              <p className="text-gray-600 text-sm">탄소배출권 가격과 트렌드를 분석하세요</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">첫 거래</h3>
              <p className="text-gray-600 text-sm">소액부터 시작하여 경험을 쌓아보세요</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <Link 
              href="/trading" 
              className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-medium inline-flex items-center"
            >
              거래 시작하기
              <ExternalLink className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-8">자주 묻는 질문</h2>
          
          <div className="space-y-6">
            {faqItems.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Q. {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  A. {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* External Resources */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-8">추가 학습 자료</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">UNFCCC 기후변화협약</h3>
              <p className="text-gray-600 text-sm mb-4">국제 탄소 시장의 공식 가이드라인</p>
              <a href="https://unfccc.int/process/the-kyoto-protocol/mechanisms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                자세히 보기 <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">Verra VCS 표준</h3>
              <p className="text-gray-600 text-sm mb-4">세계 최대 자발적 탄소 표준</p>
              <a href="https://verra.org/programs/verified-carbon-standard/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                자세히 보기 <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">Gold Standard</h3>
              <p className="text-gray-600 text-sm mb-4">지속가능발전 중심의 탄소 표준</p>
              <a href="https://www.goldstandard.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                자세히 보기 <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}