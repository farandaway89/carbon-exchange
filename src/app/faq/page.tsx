'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Search, BookOpen, Shield, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui';
import { Header } from '../../components/common';

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  icon: any;
}

const faqData: FAQItem[] = [
  // 기본 개념
  {
    id: '1',
    category: '기본 개념',
    question: '탄소배출권이란 무엇인가요?',
    answer: '탄소배출권(Carbon Credit)은 온실가스 1톤(CO2 등가량)을 배출할 수 있는 권리를 의미합니다. 기업이나 개인이 정해진 배출량보다 적게 배출하거나, 탄소 흡수 프로젝트를 통해 얻을 수 있는 크레딧입니다.',
    icon: BookOpen,
  },
  {
    id: '2',
    category: '기본 개념',
    question: 'ESG란 무엇이며 탄소배출권과 어떤 관계가 있나요?',
    answer: 'ESG는 Environmental(환경), Social(사회), Governance(지배구조)의 줄임말로, 기업의 지속가능성을 평가하는 기준입니다. 탄소배출권 거래는 ESG 중 환경(E) 부문의 핵심 요소로, 기업의 탄소중립 목표 달성에 중요한 역할을 합니다.',
    icon: BookOpen,
  },
  {
    id: '3',
    category: '기본 개념',
    question: '탄소중립(Net Zero)은 무엇인가요?',
    answer: '탄소중립은 온실가스 배출량과 흡수량이 균형을 이루어 실질적인 배출량이 0이 되는 상태입니다. 배출을 최대한 줄이고, 불가피한 배출은 탄소 흡수나 배출권 구매로 상쇄하여 달성할 수 있습니다.',
    icon: BookOpen,
  },

  // 거래 관련
  {
    id: '4',
    category: '거래 방법',
    question: '탄소배출권을 어떻게 구매할 수 있나요?',
    answer: '우리 플랫폼에서는 간단한 지갑 연결 후 원하는 탄소배출권을 선택하여 구매할 수 있습니다. MetaMask 등의 웹3 지갑을 연결하거나 시뮬레이션 모드를 사용할 수 있습니다. 구매한 크레딧은 블록체인에 안전하게 기록됩니다.',
    icon: TrendingUp,
  },
  {
    id: '5',
    category: '거래 방법',
    question: '최소 구매 수량이 있나요?',
    answer: '최소 구매 수량은 0.01 tCO2eq입니다. 개인 사용자부터 대기업까지 모든 규모의 탄소 상쇄 요구를 충족할 수 있도록 유연한 거래량을 제공합니다.',
    icon: TrendingUp,
  },
  {
    id: '6',
    category: '거래 방법',
    question: '거래 수수료는 얼마인가요?',
    answer: '플랫폼 거래 수수료는 거래 금액의 0.25%입니다. 이는 업계 최저 수준으로, 투명한 블록체인 기술을 통해 중간 수수료를 최소화했습니다. 추가로 네트워크 가스비가 발생할 수 있습니다.',
    icon: TrendingUp,
  },
  {
    id: '7',
    category: '거래 방법',
    question: '구매한 탄소배출권은 어떻게 관리되나요?',
    answer: '구매한 탄소배출권은 블록체인에 NFT 형태로 저장되어 소유권이 투명하게 관리됩니다. 대시보드에서 보유 현황을 확인하고, 필요시 다른 주소로 전송하거나 은퇴(retire)시킬 수 있습니다.',
    icon: TrendingUp,
  },

  // 보안 및 검증
  {
    id: '8',
    category: '보안 및 검증',
    question: '탄소배출권의 진위성은 어떻게 보장되나요?',
    answer: '우리 플랫폼의 모든 탄소배출권은 VCS(Verified Carbon Standard), Gold Standard 등 국제 인증기관의 검증을 받았습니다. 블록체인 기술을 통해 이중 계산을 방지하고, 제3자 검증 기관의 실시간 모니터링을 받습니다.',
    icon: Shield,
  },
  {
    id: '9',
    category: '보안 및 검증',
    question: '블록체인 보안은 어떻게 이루어지나요?',
    answer: '스마트 컨트랙트는 여러 보안 감사기관의 검증을 받았으며, 멀티시그 지갑을 통한 안전한 자금 관리를 실시합니다. 또한 모든 거래는 불변의 블록체인 기록으로 투명성을 보장합니다.',
    icon: Shield,
  },
  {
    id: '10',
    category: '보안 및 검증',
    question: '개인정보 보호는 어떻게 이루어지나요?',
    answer: '우리는 최소한의 개인정보만 수집하며, 지갑 주소를 통한 익명성을 보장합니다. GDPR 및 개인정보보호법을 준수하며, 모든 데이터는 암호화되어 저장됩니다.',
    icon: Shield,
  },

  // 기술적 문제
  {
    id: '11',
    category: '기술 지원',
    question: 'MetaMask 연결에 문제가 있어요.',
    answer: 'MetaMask가 최신 버전인지 확인하고, 브라우저를 새로고침해 주세요. 네트워크가 올바른지 확인하고, 팝업이 차단되지 않았는지도 체크해 주세요. 여전히 문제가 있다면 시뮬레이션 모드를 사용해 볼 수 있습니다.',
    icon: HelpCircle,
  },
  {
    id: '12',
    category: '기술 지원',
    question: '거래가 실패했어요. 어떻게 해야 하나요?',
    answer: '거래 실패의 주요 원因은 가스비 부족, 네트워크 혼잡, 지갑 승인 거부 등입니다. 가스비를 충분히 설정하고, 네트워크 상태가 안정될 때 다시 시도해 주세요. 문제가 지속되면 고객지원팀에 문의해 주세요.',
    icon: HelpCircle,
  },
  {
    id: '13',
    category: '기술 지원',
    question: '모바일에서도 사용할 수 있나요?',
    answer: '네, 우리 플랫폼은 반응형 디자인으로 모바일에서도 완벽하게 작동합니다. MetaMask 모바일 앱이나 WalletConnect를 지원하는 지갑을 통해 모바일에서도 거래할 수 있습니다.',
    icon: HelpCircle,
  },

  // 비즈니스
  {
    id: '14',
    category: '비즈니스',
    question: '기업용 대량 구매 서비스가 있나요?',
    answer: '네, 기업용 대량 구매 시 특별 할인과 맞춤형 서비스를 제공합니다. 전담 계정 관리자, 정기 리포팅, API 연동 등의 서비스를 포함하며, 별도 문의를 통해 상담받을 수 있습니다.',
    icon: TrendingUp,
  },
  {
    id: '15',
    category: '비즈니스',
    question: 'API 연동이 가능한가요?',
    answer: '네, 기업 고객을 위한 RESTful API를 제공합니다. 자동 구매, 포트폴리오 조회, 거래 내역 등의 기능을 프로그래밍적으로 접근할 수 있으며, 상세 문서와 SDK도 제공됩니다.',
    icon: TrendingUp,
  },
];

const categories = ['전체', '기본 개념', '거래 방법', '보안 및 검증', '기술 지원', '비즈니스'];

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const filteredFAQs = faqData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '전체' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
              <HelpCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            자주 묻는 질문
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            탄소배출권 거래에 대한 궁금한 점들을 한 곳에서 해결하세요.
            찾는 답이 없다면 언제든 문의해 주세요.
          </p>
        </div>

        {/* 검색 및 카테고리 */}
        <div className="mb-8">
          {/* 검색바 */}
          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="질문을 검색해보세요..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                       focus:ring-2 focus:ring-green-500 focus:border-transparent
                       transition-colors"
            />
          </div>

          {/* 카테고리 버튼 */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-200"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* FAQ 목록 */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                검색 결과가 없습니다. 다른 키워드로 검색해보세요.
              </p>
            </div>
          ) : (
            filteredFAQs.map((item) => {
              const isExpanded = expandedItems.includes(item.id);
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-soft transition-colors"
                >
                  <button
                    onClick={() => toggleExpanded(item.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between
                             hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors
                             focus:outline-none focus:ring-2 focus:ring-green-500 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg">
                        <IconComponent className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                          {item.category}
                        </span>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          {item.question}
                        </h3>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-4">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 ml-11">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* 추가 도움말 */}
        <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-8 text-center transition-colors">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            더 궁금한 점이 있으신가요?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            전문 상담팀이 24시간 여러분의 질문에 답변드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              className="transform hover:scale-105 transition-all duration-200"
            >
              실시간 채팅 상담
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="transform hover:scale-105 transition-all duration-200"
            >
              이메일 문의
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}