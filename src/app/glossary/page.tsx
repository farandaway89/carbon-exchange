'use client';

import { useState } from 'react';
import { Search, BookOpen, Filter, ExternalLink } from 'lucide-react';
import { Button } from '../../components/ui';
import { Header } from '../../components/common';

interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
  example?: string;
}

const glossaryData: GlossaryTerm[] = [
  {
    id: '1',
    term: '탄소배출권 (Carbon Credit)',
    definition: '온실가스 1톤(CO2 등가량)을 배출할 수 있는 권리 또는 1톤의 온실가스를 감축했을 때 얻는 크레딧입니다.',
    category: '기본 개념',
    example: '태양광 발전소가 화력발전 대신 청정에너지를 생산하여 100톤의 CO2 배출을 줄였다면 100개의 탄소배출권을 얻을 수 있습니다.',
    relatedTerms: ['탄소중립', 'VCS', 'Gold Standard']
  },
  {
    id: '2',
    term: '탄소중립 (Net Zero)',
    definition: '온실가스 배출량과 흡수량이 균형을 이루어 실질적인 배출량이 0이 되는 상태입니다.',
    category: '기본 개념',
    example: '기업이 연간 1,000톤의 CO2를 배출하고, 나무심기와 탄소배출권 구매를 통해 1,000톤을 상쇄하면 탄소중립을 달성한 것입니다.',
    relatedTerms: ['탄소배출권', '탄소상쇄']
  },
  {
    id: '3',
    term: 'ESG',
    definition: 'Environmental(환경), Social(사회), Governance(지배구조)의 줄임말로, 기업의 지속가능성을 평가하는 기준입니다.',
    category: '기본 개념',
    example: 'E: 탄소 배출 감소, S: 근로자 복지 개선, G: 투명한 경영 구조 등이 ESG 평가 요소입니다.',
    relatedTerms: ['지속가능성', '탄소배출권']
  },
  {
    id: '4',
    term: 'VCS (Verified Carbon Standard)',
    definition: '세계에서 가장 널리 사용되는 자발적 온실가스 프로그램으로, 탄소배출권의 품질과 신뢰성을 보장합니다.',
    category: '인증 기관',
    example: 'VCS 인증을 받은 산림보전 프로젝트는 국제적으로 인정받는 고품질 탄소배출권을 생산합니다.',
    relatedTerms: ['Gold Standard', 'CDM']
  },
  {
    id: '5',
    term: 'Gold Standard',
    definition: 'WWF와 다른 NGO들이 설립한 탄소배출권 인증 기준으로, 환경적, 사회적 이익을 모두 고려합니다.',
    category: '인증 기관',
    example: 'Gold Standard 인증 프로젝트는 CO2 감축뿐만 아니라 지역사회 일자리 창출 효과도 입증해야 합니다.',
    relatedTerms: ['VCS', 'CDM']
  },
  {
    id: '6',
    term: 'CDM (Clean Development Mechanism)',
    definition: '교토의정서에 따른 청정개발체제로, 개발도상국의 온실가스 감축 프로젝트에서 발생하는 배출권입니다.',
    category: '인증 기관',
    example: '인도의 풍력발전 CDM 프로젝트는 유엔 승인을 받아 국제적으로 거래 가능한 CER을 발급합니다.',
    relatedTerms: ['CER', 'VCS', 'Gold Standard']
  },
  {
    id: '7',
    term: 'CER (Certified Emission Reduction)',
    definition: 'CDM 프로젝트에서 발급되는 공식 탄소배출권으로, 유엔기후변화협약 사무국이 인증합니다.',
    category: '배출권 유형',
    example: '브라질의 바이오매스 발전소 CDM 프로젝트에서 연간 50,000개의 CER이 발급됩니다.',
    relatedTerms: ['CDM', 'VER']
  },
  {
    id: '8',
    term: 'VER (Voluntary Emission Reduction)',
    definition: '자발적 탄소시장에서 거래되는 배출권으로, VCS, Gold Standard 등 민간 기준에 따라 인증됩니다.',
    category: '배출권 유형',
    example: '아마존 산림보전 VCS 프로젝트에서 발급되는 VER을 기업이 자발적으로 구매하여 탄소중립을 달성합니다.',
    relatedTerms: ['VCS', 'Gold Standard', 'CER']
  },
  {
    id: '9',
    term: 'REDD+ (Reducing Emissions from Deforestation and forest Degradation)',
    definition: '산림전용 및 산림황폐화로 인한 배출 감소 프로그램으로, 개발도상국의 산림보전을 지원합니다.',
    category: '프로젝트 유형',
    example: '콩고의 REDD+ 프로젝트는 20만 헥타르의 산림을 보전하여 연간 100만 톤의 CO2 배출을 방지합니다.',
    relatedTerms: ['산림보전', 'VCS']
  },
  {
    id: '10',
    term: '재생에너지 (Renewable Energy)',
    definition: '태양광, 풍력, 수력 등 자연적으로 재생 가능한 에너지원으로, 탄소배출권 프로젝트의 주요 분야입니다.',
    category: '프로젝트 유형',
    example: '몽골의 100MW 풍력발전소는 화력발전을 대체하여 연간 300,000개의 탄소배출권을 생산합니다.',
    relatedTerms: ['에너지 효율성', 'CDM']
  },
  {
    id: '11',
    term: '에너지 효율성 (Energy Efficiency)',
    definition: '같은 양의 에너지로 더 많은 서비스를 제공하거나, 같은 서비스를 더 적은 에너지로 제공하는 기술입니다.',
    category: '프로젝트 유형',
    example: 'LED 조명 교체 프로젝트는 기존 형광등 대비 60% 전력 절약으로 탄소배출권을 획득할 수 있습니다.',
    relatedTerms: ['재생에너지', '산업공정']
  },
  {
    id: '12',
    term: '메탄 포집 (Methane Capture)',
    definition: '매립지, 농업, 축산업에서 발생하는 메탄을 포집하여 에너지로 활용하거나 소각하는 기술입니다.',
    category: '프로젝트 유형',
    example: '돼지 농장의 바이오가스 플랜트는 메탄을 포집하여 전기를 생산하고 탄소배출권을 얻습니다.',
    relatedTerms: ['바이오가스', '축산업']
  },
  {
    id: '13',
    term: '추가성 (Additionality)',
    definition: '탄소배출권 프로젝트가 기존 상황보다 추가적인 온실가스 감축을 달성하는지를 판단하는 기준입니다.',
    category: '검증 기준',
    example: '새로운 태양광 발전소가 정부 의무 없이 자발적으로 건설되었다면 추가성을 만족합니다.',
    relatedTerms: ['베이스라인', 'MRV']
  },
  {
    id: '14',
    term: '베이스라인 (Baseline)',
    definition: '탄소배출권 프로젝트가 없었다면 발생했을 온실가스 배출량을 의미하는 기준선입니다.',
    category: '검증 기준',
    example: '풍력발전소의 베이스라인은 같은 전력량을 화력발전으로 생산했을 때의 CO2 배출량입니다.',
    relatedTerms: ['추가성', 'MRV']
  },
  {
    id: '15',
    term: 'MRV (Measurement, Reporting, Verification)',
    definition: '온실가스 감축량의 측정, 보고, 검증 시스템으로 탄소배출권의 신뢰성을 보장합니다.',
    category: '검증 기준',
    example: '산림 프로젝트는 위성 이미지와 현장 조사를 통해 탄소 저장량을 측정하고 제3자가 검증합니다.',
    relatedTerms: ['추가성', '베이스라인']
  },
  {
    id: '16',
    term: '이중 계산 (Double Counting)',
    definition: '같은 탄소 감축량이 여러 곳에서 중복으로 계산되는 문제로, 블록체인 기술로 방지할 수 있습니다.',
    category: '기술적 이슈',
    example: '한 국가의 재생에너지가 국가 목표와 기업의 탄소중립에 동시에 사용되면 이중 계산입니다.',
    relatedTerms: ['블록체인', '레지스트리']
  },
  {
    id: '17',
    term: '레지스트리 (Registry)',
    definition: '탄소배출권의 발급, 소유권 이전, 은퇴 등을 기록하는 공식 데이터베이스 시스템입니다.',
    category: '기술적 이슈',
    example: 'VCS 레지스트리에서 탄소배출권의 전체 생명주기를 투명하게 추적할 수 있습니다.',
    relatedTerms: ['블록체인', '이중 계산']
  },
  {
    id: '18',
    term: '은퇴 (Retirement)',
    definition: '탄소배출권을 영구적으로 사용하여 더 이상 거래할 수 없게 만드는 과정입니다.',
    category: '거래 용어',
    example: '기업이 탄소중립 목표를 위해 1,000개 탄소배출권을 구매하여 은퇴시킵니다.',
    relatedTerms: ['상쇄', '레지스트리']
  },
  {
    id: '19',
    term: '상쇄 (Offsetting)',
    definition: '자신의 온실가스 배출량을 탄소배출권 구매나 감축 활동으로 상계하는 행위입니다.',
    category: '거래 용어',
    example: '항공사가 승객의 비행기 탄소 배출량만큼 탄소배출권을 구매하여 상쇄 서비스를 제공합니다.',
    relatedTerms: ['은퇴', '탄소중립']
  },
  {
    id: '20',
    term: '빈티지 (Vintage)',
    definition: '탄소배출권이 생성된 연도를 의미하며, 최신 빈티지일수록 가치가 높습니다.',
    category: '거래 용어',
    example: '2023년 빈티지 탄소배출권이 2020년 빈티지보다 높은 가격에 거래됩니다.',
    relatedTerms: ['품질', '프리미엄']
  }
];

const categories = ['전체', '기본 개념', '인증 기관', '배출권 유형', '프로젝트 유형', '검증 기준', '기술적 이슈', '거래 용어'];

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [sortBy, setSortBy] = useState<'alphabetical' | 'category'>('alphabetical');

  const filteredTerms = glossaryData.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '전체' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'alphabetical') {
      return a.term.localeCompare(b.term);
    } else {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.term.localeCompare(b.term);
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
              <BookOpen className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            탄소배출권 용어집
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            탄소배출권과 ESG 관련 전문 용어들을 쉽게 찾아보세요.
            전문가 수준의 지식을 누구나 이해할 수 있게 설명합니다.
          </p>
        </div>

        {/* 검색 및 필터 */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* 검색바 */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="용어를 검색해보세요..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                         focus:ring-2 focus:ring-green-500 focus:border-transparent
                         transition-colors"
              />
            </div>

            {/* 정렬 선택 */}
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'alphabetical' | 'category')}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                         focus:ring-2 focus:ring-green-500 focus:border-transparent
                         transition-colors"
              >
                <option value="alphabetical">가나다순</option>
                <option value="category">카테고리순</option>
              </select>
            </div>
          </div>

          {/* 카테고리 필터 */}
          <div className="flex flex-wrap gap-2">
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

        {/* 검색 결과 카운트 */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-300">
            총 <span className="font-semibold text-green-600 dark:text-green-400">{filteredTerms.length}</span>개의 용어를 찾았습니다.
          </p>
        </div>

        {/* 용어 목록 */}
        <div className="space-y-6">
          {filteredTerms.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                검색 결과가 없습니다. 다른 키워드로 검색해보세요.
              </p>
            </div>
          ) : (
            filteredTerms.map((term) => (
              <div
                key={term.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-6 transition-colors
                         hover:shadow-medium transition-shadow duration-200"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="flex-1">
                    {/* 용어 헤더 */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {term.term}
                      </h3>
                      <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
                        {term.category}
                      </span>
                    </div>

                    {/* 정의 */}
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      {term.definition}
                    </p>

                    {/* 예시 */}
                    {term.example && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                        <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">예시</h4>
                        <p className="text-blue-800 dark:text-blue-200 text-sm">
                          {term.example}
                        </p>
                      </div>
                    )}

                    {/* 관련 용어 */}
                    {term.relatedTerms && term.relatedTerms.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">관련 용어</h4>
                        <div className="flex flex-wrap gap-2">
                          {term.relatedTerms.map((relatedTerm) => (
                            <button
                              key={relatedTerm}
                              onClick={() => setSearchTerm(relatedTerm)}
                              className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300
                                       px-3 py-1 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600
                                       transition-colors cursor-pointer"
                            >
                              {relatedTerm}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 추가 자료 안내 */}
        <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-8 text-center transition-colors">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            더 자세한 학습이 필요하신가요?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            전문가가 직접 작성한 심화 학습 자료와 실제 사례를 확인해보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              icon={BookOpen}
              className="transform hover:scale-105 transition-all duration-200"
            >
              학습센터 방문
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={ExternalLink}
              className="transform hover:scale-105 transition-all duration-200"
            >
              전문 자료 다운로드
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}