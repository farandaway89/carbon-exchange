'use client';

import { useState } from 'react';
import { Search, FileText, Download, Calendar, Tag, TrendingUp, Globe, Leaf } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface ResearchReport {
  id: string;
  title: string;
  category: string;
  publishDate: string;
  downloadCount: number;
  summary: string;
  tags: string[];
  type: 'report' | 'whitepaper' | 'analysis' | 'policy';
}

const researchReports: ResearchReport[] = [
  {
    id: '1',
    title: '2025 글로벌 탄소배출권 시장 전망 보고서',
    category: '시장분석',
    publishDate: '2025-01-10',
    downloadCount: 1247,
    summary: '2025년 글로벌 탄소배출권 시장 규모가 150억 달러를 돌파할 것으로 예상되며, 특히 아시아 태평양 지역의 성장률이 25%에 달할 전망입니다.',
    tags: ['시장전망', '글로벌', '성장률'],
    type: 'report'
  },
  {
    id: '2',
    title: 'EU ETS Phase 5 정책 변화와 시장 영향 분석',
    category: '정책분석',
    publishDate: '2025-01-05',
    downloadCount: 892,
    summary: 'EU 배출권거래제 5단계 개편이 탄소 가격에 미치는 영향과 기업들의 대응 전략을 심층 분석했습니다.',
    tags: ['EU ETS', '정책', '규제'],
    type: 'analysis'
  },
  {
    id: '3',
    title: '블록체인 기반 탄소크레딧 추적 시스템 기술 백서',
    category: '기술혁신',
    publishDate: '2024-12-28',
    downloadCount: 2156,
    summary: '블록체인 기술을 활용한 탄소크레딧의 투명한 추적과 이중 계산 방지 방법에 대한 기술적 솔루션을 제시합니다.',
    tags: ['블록체인', '기술', '투명성'],
    type: 'whitepaper'
  },
  {
    id: '4',
    title: 'ESG 투자와 탄소배출권의 상관관계 연구',
    category: 'ESG',
    publishDate: '2024-12-20',
    downloadCount: 1634,
    summary: 'ESG 투자 증가가 탄소배출권 수요에 미치는 영향과 기업 가치 평가에서의 탄소 리스크 반영 현황을 분석했습니다.',
    tags: ['ESG', '투자', '리스크'],
    type: 'analysis'
  },
  {
    id: '5',
    title: '자발적 탄소시장(VCM) 품질 표준 개선 방안',
    category: '품질관리',
    publishDate: '2024-12-15',
    downloadCount: 743,
    summary: '자발적 탄소시장의 크레딧 품질 향상을 위한 새로운 검증 표준과 모니터링 시스템을 제안합니다.',
    tags: ['VCM', '품질', '표준'],
    type: 'policy'
  },
  {
    id: '6',
    title: '탄소중립 달성을 위한 산업별 로드맵',
    category: '산업분석',
    publishDate: '2024-12-10',
    downloadCount: 1987,
    summary: '주요 산업별 탄소중립 목표 달성 전략과 탄소배출권 활용 방안을 구체적으로 제시합니다.',
    tags: ['탄소중립', '산업', '로드맵'],
    type: 'report'
  }
];

const categories = ['전체', '시장분석', '정책분석', '기술혁신', 'ESG', '품질관리', '산업분석'];
const reportTypes = ['전체', 'report', 'whitepaper', 'analysis', 'policy'];

export default function ResearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [selectedType, setSelectedType] = useState('전체');

  const filteredReports = researchReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === '전체' || report.category === selectedCategory;
    const matchesType = selectedType === '전체' || report.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'report': return FileText;
      case 'whitepaper': return Globe;
      case 'analysis': return TrendingUp;
      case 'policy': return Leaf;
      default: return FileText;
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'report': return '리포트';
      case 'whitepaper': return '백서';
      case 'analysis': return '분석';
      case 'policy': return '정책';
      default: return '문서';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full">
              <FileText className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            전문 연구자료
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            탄소배출권 시장의 최신 연구 보고서와 전문가 분석을 제공합니다.
            시장 동향부터 기술 혁신까지, 심층적인 인사이트를 얻어보세요.
          </p>
        </div>

        {/* 검색 및 필터 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8 transition-colors">
          {/* 검색바 */}
          <div className="relative max-w-lg mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="연구자료를 검색하세요..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                       focus:ring-2 focus:ring-purple-500 focus:border-transparent
                       transition-colors"
            />
          </div>

          {/* 카테고리 필터 */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">카테고리</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* 유형 필터 */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">문서 유형</h3>
            <div className="flex flex-wrap gap-2">
              {reportTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                >
                  {type === '전체' ? '전체' : getTypeName(type)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* 연구자료 목록 */}
        <div className="space-y-6">
          {filteredReports.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                검색 결과가 없습니다. 다른 키워드로 검색해보세요.
              </p>
            </div>
          ) : (
            filteredReports.map((report) => {
              const TypeIcon = getTypeIcon(report.type);

              return (
                <div
                  key={report.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors hover:shadow-md"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start space-x-3">
                        <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg flex-shrink-0">
                          <TypeIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                              {report.category}
                            </span>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                              {getTypeName(report.type)}
                            </span>
                          </div>
                          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {report.title}
                          </h2>
                          <p className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
                            {report.summary}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {new Date(report.publishDate).toLocaleDateString('ko-KR')}
                            </div>
                            <div className="flex items-center">
                              <Download className="h-4 w-4 mr-1" />
                              {report.downloadCount.toLocaleString()} 다운로드
                            </div>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-1">
                            {report.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                              >
                                <Tag className="h-3 w-3 mr-1" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex-shrink-0">
                      <Button
                        variant="primary"
                        size="sm"
                        icon={Download}
                        className="w-full lg:w-auto"
                      >
                        다운로드
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* 구독 안내 */}
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-8 text-center transition-colors">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            최신 연구자료 알림 서비스
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            새로운 연구 보고서와 시장 분석 자료가 발행될 때마다
            가장 먼저 알림을 받으실 수 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="이메일 주소를 입력하세요"
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                       focus:ring-2 focus:ring-purple-500 focus:border-transparent
                       transition-colors"
            />
            <Button
              variant="primary"
              className="sm:w-auto"
            >
              구독하기
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}