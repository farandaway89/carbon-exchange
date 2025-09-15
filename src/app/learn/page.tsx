'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Users, Shield, TrendingUp, CheckCircle, ExternalLink, Play, Clock, Star, ArrowRight, Calculator, HelpCircle, FileText, Award, Target } from 'lucide-react';
import { Button, CardSkeleton } from '../../components/ui';
import { Header } from '../../components/common';
import LearningModule from '../../components/learning/LearningModule';
import CoursePlayer from '../../components/learning/CoursePlayer';

interface LearnSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  topics: string[];
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  progress?: number;
}

interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  duration: string;
  lessons: number;
  rating: number;
  category: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

const learningSections: LearnSection[] = [
  {
    id: '1',
    title: '탄소배출권 기초',
    description: '탄소배출권의 개념과 작동 원리를 이해해보세요',
    icon: 'BookOpen',
    duration: '2시간',
    difficulty: 'beginner',
    progress: 0,
    topics: [
      '탄소배출권이란 무엇인가?',
      '탄소 시장의 종류 (의무시장 vs 자발적 시장)',
      '탄소 크레딧 생성 과정',
      '국제 탄소 표준 (VCS, Gold Standard 등)'
    ]
  },
  {
    id: '2',
    title: 'ESG와 지속가능성',
    description: 'ESG 경영과 탄소배출권의 관계를 학습하세요',
    icon: 'Users',
    duration: '3시간',
    difficulty: 'intermediate',
    progress: 0,
    topics: [
      'ESG 경영의 중요성',
      '환경(E) 지표 측정 방법',
      '사회적 책임(S) 활동',
      '지배구조(G) 투명성'
    ]
  },
  {
    id: '3',
    title: '블록체인 기술',
    description: '블록체인이 탄소 시장에 미치는 영향을 알아보세요',
    icon: 'Shield',
    duration: '2.5시간',
    difficulty: 'intermediate',
    progress: 0,
    topics: [
      '블록체인 기반 탄소 거래의 장점',
      '스마트 컨트랙트 활용',
      '투명성과 추적성 확보',
      '중개 비용 절감 효과'
    ]
  },
  {
    id: '4',
    title: '거래 전략',
    description: '효과적인 탄소배출권 거래 전략을 배워보세요',
    icon: 'TrendingUp',
    duration: '4시간',
    difficulty: 'advanced',
    progress: 0,
    topics: [
      '시장 분석 방법',
      '포트폴리오 다각화',
      '리스크 관리',
      '장기 투자 전략'
    ]
  }
];

const featuredCourses: Course[] = [
  {
    id: '1',
    title: '탄소배출권 거래 완전 정복',
    description: '기초부터 실전까지, 탄소배출권 거래의 모든 것을 배우는 종합 과정',
    thumbnail: '/api/placeholder/course-1',
    instructor: '김환경 박사',
    duration: '8시간',
    lessons: 24,
    rating: 4.9,
    category: '종합',
    isFeatured: true,
    isNew: false
  },
  {
    id: '2',
    title: 'ESG 투자 전략과 실무',
    description: 'ESG 기준을 활용한 지속가능한 투자 포트폴리오 구성법',
    thumbnail: '/api/placeholder/course-2',
    instructor: '박지속 전문가',
    duration: '6시간',
    lessons: 18,
    rating: 4.8,
    category: 'ESG',
    isFeatured: true,
    isNew: true
  },
  {
    id: '3',
    title: '블록체인 기반 탄소거래',
    description: '스마트 컨트랙트와 DeFi를 활용한 차세대 탄소시장 이해',
    thumbnail: '/api/placeholder/course-3',
    instructor: '이블록 개발자',
    duration: '5시간',
    lessons: 15,
    rating: 4.7,
    category: '기술',
    isFeatured: false,
    isNew: true
  }
];

const quickActions = [
  {
    title: '탄소계산기',
    description: '개인/기업 탄소발자국 측정',
    icon: 'Calculator',
    href: '/calculator',
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400'
  },
  {
    title: 'FAQ',
    description: '자주 묻는 질문과 답변',
    icon: 'HelpCircle',
    href: '/faq',
    color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
  },
  {
    title: '용어집',
    description: '전문 용어 사전',
    icon: 'FileText',
    href: '/glossary',
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400'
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
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [isLoading, setIsLoading] = useState(false);
  const [learningProgress, setLearningProgress] = useState<{[key: string]: number}>({});
  const [currentLearning, setCurrentLearning] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [activeCourse, setActiveCourse] = useState<string | null>(null);

  const categories = ['전체', '기초', 'ESG', '기술', '거래전략'];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'advanced':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '초급';
      case 'intermediate':
        return '중급';
      case 'advanced':
        return '고급';
      default:
        return '초급';
    }
  };

  // 학습 시작 함수 (실제 시뮬레이터 실행)
  const startLearning = (sectionId: string) => {
    setActiveModule(sectionId);
  };

  // 모듈 완료 처리
  const handleModuleComplete = (sectionId: string, score: number) => {
    setLearningProgress(prev => ({
      ...prev,
      [sectionId]: 100
    }));
    setActiveModule(null);
    alert(`학습 완료! 점수: ${score}점`);
  };

  // 강의 시작 함수 (실제 강의 플레이어 실행)
  const startCourse = (courseId: string, courseTitle: string) => {
    setActiveCourse(courseId);
  };

  // 강의 완료 처리
  const handleCourseComplete = (courseId: string, score: number) => {
    setActiveCourse(null);
    alert(`강의 완료! "${featuredCourses.find(c => c.id === courseId)?.title}" 점수: ${score}점`);
  };

  // 활성 강의가 있으면 강의 플레이어 표시
  if (activeCourse) {
    return (
      <CoursePlayer
        courseId={activeCourse}
        onComplete={(score) => handleCourseComplete(activeCourse, score)}
        onBack={() => setActiveCourse(null)}
      />
    );
  }

  // 활성 모듈이 있으면 해당 모듈 표시
  if (activeModule) {
    const section = learningSections.find(s => s.id === activeModule);
    return (
      <LearningModule
        moduleId={activeModule}
        moduleTitle={section?.title || '학습 모듈'}
        onComplete={(score) => handleModuleComplete(activeModule, score)}
        onBack={() => setActiveModule(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 dark:bg-green-900 p-4 rounded-full">
              <BookOpen className="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl mb-6">
            ESG & 탄소배출권 학습센터
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            탄소배출권, ESG, 블록체인의 기초부터 고급 거래 전략까지
            전문가가 엄선한 학습 자료로 시작하세요
          </p>

          <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-xl p-8 max-w-4xl mx-auto transition-colors">
            <div className="flex items-center justify-center mb-4">
              <Target className="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                왜 탄소배출권 거래가 중요한가요?
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              2030년까지 전 세계 탄소배출량을 45% 줄여야 하는 상황에서,
              탄소배출권 시장은 연간 1,000억 달러 규모로 성장하고 있습니다.
              기업들은 탄소중립 달성을 위해 효율적인 탄소 관리가 필수가 되었습니다.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            빠른 시작
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const IconComponent = action.icon === 'Calculator' ? Calculator :
                                   action.icon === 'HelpCircle' ? HelpCircle : FileText;

              return (
                <Link key={action.title} href={action.href}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-200 cursor-pointer group">
                    <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {action.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {action.description}
                    </p>
                    <ArrowRight className="h-4 w-4 text-green-600 dark:text-green-400 mt-3 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </Link>
              );
            })}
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
                
                <div className="mt-6">
                  {/* 진도 표시 */}
                  {learningProgress[section.id] && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>진도</span>
                        <span>{learningProgress[section.id]}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${learningProgress[section.id]}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => startLearning(section.id)}
                    disabled={currentLearning === section.id}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                      currentLearning === section.id
                        ? 'bg-gray-400 cursor-not-allowed text-white'
                        : learningProgress[section.id] === 100
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {currentLearning === section.id ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        학습 중...
                      </div>
                    ) : learningProgress[section.id] === 100 ? (
                      '다시 학습하기'
                    ) : learningProgress[section.id] ? (
                      '계속 학습하기'
                    ) : (
                      '학습 시작하기'
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Courses */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">추천 강의</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.slice(0, 6).map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-white opacity-80" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded">
                      {course.category}
                    </span>
                    {course.isNew && (
                      <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded">
                        NEW
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {course.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {course.duration}
                    </span>
                    <span className="flex items-center">
                      <Star className="h-4 w-4 mr-1 fill-current text-yellow-400" />
                      {course.rating}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">
                      강사: {course.instructor}
                    </span>
                    <span className="text-sm text-gray-600">
                      {course.lessons}개 강의
                    </span>
                  </div>

                  <button
                    onClick={() => startCourse(course.id, course.title)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    강의 시작하기
                  </button>
                </div>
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