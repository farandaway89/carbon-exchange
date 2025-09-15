'use client';

import { useState } from 'react';
import { Shield, CheckCircle, AlertTriangle, FileText, Globe, Calendar, Users, Award, Gavel, BookOpen, Download, ExternalLink } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface ComplianceFramework {
  id: string;
  name: string;
  description: string;
  region: string;
  type: 'mandatory' | 'voluntary';
  status: 'compliant' | 'partial' | 'pending' | 'not_applicable';
  lastAudit?: string;
  nextAudit?: string;
  certificationBody?: string;
  requirements: string[];
  documents: { name: string; type: string; lastUpdated: string }[];
}

interface RegulatoryUpdate {
  id: string;
  title: string;
  region: string;
  type: 'regulation' | 'guidance' | 'standard' | 'alert';
  date: string;
  impact: 'high' | 'medium' | 'low';
  summary: string;
  actionRequired: boolean;
}

const complianceFrameworks: ComplianceFramework[] = [
  {
    id: 'eu-ets',
    name: 'EU ETS (European Union Emissions Trading System)',
    description: '유럽연합 배출권거래제도 - 세계 최대 탄소배출권 거래 시스템',
    region: 'EU',
    type: 'mandatory',
    status: 'compliant',
    lastAudit: '2024-06-15',
    nextAudit: '2025-06-15',
    certificationBody: 'DNV GL',
    requirements: [
      '연간 배출량 보고 및 검증',
      '충분한 배출권 보유 의무',
      '거래 기록 투명성 확보',
      'MRV (Monitoring, Reporting, Verification) 시스템 준수'
    ],
    documents: [
      { name: '2024년 배출량 검증 보고서', type: 'Verification Report', lastUpdated: '2024-03-15' },
      { name: 'EU ETS 준수 매뉴얼', type: 'Compliance Manual', lastUpdated: '2024-01-10' }
    ]
  },
  {
    id: 'k-ets',
    name: 'K-ETS (Korea Emissions Trading System)',
    description: '한국의 온실가스 배출권거래제도',
    region: 'KR',
    type: 'mandatory',
    status: 'compliant',
    lastAudit: '2024-09-20',
    nextAudit: '2025-09-20',
    certificationBody: '한국환경공단',
    requirements: [
      '명세서 작성 및 제출',
      '제3자 검증 의무',
      '배출권 할당 및 거래 기록 관리',
      '감축활동 계획 수립'
    ],
    documents: [
      { name: '2024년 온실가스 명세서', type: 'Emission Report', lastUpdated: '2024-03-31' },
      { name: 'K-ETS 운영지침', type: 'Operating Guidelines', lastUpdated: '2024-02-01' }
    ]
  },
  {
    id: 'vcs',
    name: 'VCS (Verified Carbon Standard)',
    description: '세계 최대 자발적 탄소크레딧 프로그램',
    region: 'Global',
    type: 'voluntary',
    status: 'compliant',
    lastAudit: '2024-08-10',
    nextAudit: '2025-02-10',
    certificationBody: 'Verra',
    requirements: [
      '프로젝트 설계문서(PDD) 작성',
      '추가성(Additionality) 입증',
      '모니터링 및 검증 계획 수립',
      '정기적인 모니터링 보고서 제출'
    ],
    documents: [
      { name: 'VCS 프로젝트 등록증', type: 'Registration Certificate', lastUpdated: '2024-08-10' },
      { name: '모니터링 보고서 Q3 2024', type: 'Monitoring Report', lastUpdated: '2024-10-15' }
    ]
  },
  {
    id: 'gold-standard',
    name: 'Gold Standard',
    description: '프리미엄 탄소크레딧 및 지속가능한 개발 표준',
    region: 'Global',
    type: 'voluntary',
    status: 'partial',
    lastAudit: '2024-05-20',
    nextAudit: '2025-05-20',
    certificationBody: 'Gold Standard Foundation',
    requirements: [
      '지속가능한 개발 기여 입증',
      '이해관계자 참여 과정',
      '환경적 완전성 보장',
      '추가적 지속가능성 영향 측정'
    ],
    documents: [
      { name: 'Gold Standard 인증서', type: 'Certificate', lastUpdated: '2024-05-20' },
      { name: '지속가능성 영향 보고서', type: 'Impact Report', lastUpdated: '2024-07-30' }
    ]
  },
  {
    id: 'tcfd',
    name: 'TCFD (Task Force on Climate-related Financial Disclosures)',
    description: '기후 관련 재무정보 공시 태스크포스 권고안',
    region: 'Global',
    type: 'voluntary',
    status: 'compliant',
    lastAudit: '2024-12-01',
    nextAudit: '2025-12-01',
    requirements: [
      '기후 관련 지배구조 공시',
      '기후 리스크 및 기회 평가',
      '기후 시나리오 분석',
      '목표 및 지표 설정'
    ],
    documents: [
      { name: 'TCFD 준수 보고서 2024', type: 'Compliance Report', lastUpdated: '2024-12-01' },
      { name: '기후 시나리오 분석 보고서', type: 'Scenario Analysis', lastUpdated: '2024-10-15' }
    ]
  }
];

const regulatoryUpdates: RegulatoryUpdate[] = [
  {
    id: '1',
    title: 'EU ETS Phase 5 개정안 최종 승인',
    region: 'EU',
    type: 'regulation',
    date: '2025-01-10',
    impact: 'high',
    summary: '2026년부터 적용될 EU ETS 5단계의 주요 변경사항이 최종 승인되었습니다. 무료할당량 감소 및 해상운송 부문 포함이 주요 내용입니다.',
    actionRequired: true
  },
  {
    id: '2',
    title: 'Article 6.4 메커니즘 운영 규칙 발표',
    region: 'Global',
    type: 'standard',
    date: '2025-01-08',
    impact: 'medium',
    summary: 'UNFCCC Article 6.4 메커니즘의 구체적인 운영 규칙이 발표되어 국제 탄소크레딧 시장에 새로운 표준이 적용됩니다.',
    actionRequired: false
  },
  {
    id: '3',
    title: '한국 K-ETS 4기 기본계획 수정안',
    region: 'KR',
    type: 'regulation',
    date: '2025-01-05',
    impact: 'high',
    summary: 'K-ETS 4기(2026-2030) 기본계획 수정안이 발표되어 할당량 및 유상할당 비율이 조정됩니다.',
    actionRequired: true
  },
  {
    id: '4',
    title: 'VCS v4.5 업데이트 - 새로운 방법론 승인',
    region: 'Global',
    type: 'standard',
    date: '2025-01-03',
    impact: 'medium',
    summary: 'VCS 프로그램에서 블루카본 및 직접공기포집(DAC) 관련 새로운 방법론이 승인되었습니다.',
    actionRequired: false
  },
  {
    id: '5',
    title: 'CSRD 첫 번째 보고 기한 임박',
    region: 'EU',
    type: 'alert',
    date: '2024-12-30',
    impact: 'high',
    summary: '기업지속가능성 보고지침(CSRD) 적용 대상 기업의 첫 보고서 제출 기한이 2025년 4월로 예정되어 있습니다.',
    actionRequired: true
  }
];

export default function CompliancePage() {
  const [selectedTab, setSelectedTab] = useState<'frameworks' | 'updates' | 'documents'>('frameworks');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const regions = ['All', 'Global', 'EU', 'KR', 'US', 'APAC'];

  const getStatusColor = (status: ComplianceFramework['status']) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'partial': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'pending': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'not_applicable': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: ComplianceFramework['status']) => {
    switch (status) {
      case 'compliant': return CheckCircle;
      case 'partial': return AlertTriangle;
      case 'pending': return Calendar;
      default: return AlertTriangle;
    }
  };

  const getStatusText = (status: ComplianceFramework['status']) => {
    switch (status) {
      case 'compliant': return '준수';
      case 'partial': return '부분 준수';
      case 'pending': return '진행 중';
      case 'not_applicable': return '해당 없음';
      default: return status;
    }
  };

  const getImpactColor = (impact: RegulatoryUpdate['impact']) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const filteredFrameworks = selectedRegion === 'All'
    ? complianceFrameworks
    : complianceFrameworks.filter(f => f.region === selectedRegion);

  const filteredUpdates = selectedRegion === 'All'
    ? regulatoryUpdates
    : regulatoryUpdates.filter(u => u.region === selectedRegion);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
              <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            규제 준수 및 컴플라이언스 센터
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            글로벌 탄소시장의 규제 요구사항을 체계적으로 관리하고,
            최신 규제 동향을 실시간으로 모니터링하여 완벽한 컴플라이언스를 보장합니다.
          </p>
        </div>

        {/* 컴플라이언스 상태 요약 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">준수 중인 프레임워크</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">4</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">부분 준수</p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">1</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">예정된 감사</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">3</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">신규 업데이트</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">2</p>
              </div>
              <Gavel className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* 탭 네비게이션 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft mb-8 transition-colors">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'frameworks', label: '컴플라이언스 프레임워크', icon: Shield },
                { key: 'updates', label: '규제 업데이트', icon: Gavel },
                { key: 'documents', label: '문서 관리', icon: FileText }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setSelectedTab(key as any)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    selectedTab === key
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* 지역 필터 */}
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700 transition-colors">
            <div className="flex items-center space-x-4">
              <Globe className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">지역:</span>
              <div className="flex space-x-2">
                {regions.map((region) => (
                  <Button
                    key={region}
                    variant={selectedRegion === region ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedRegion(region)}
                  >
                    {region}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 컨텐츠 영역 */}
        {selectedTab === 'frameworks' && (
          <div className="space-y-6">
            {filteredFrameworks.map((framework) => {
              const StatusIcon = getStatusIcon(framework.status);

              return (
                <div
                  key={framework.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {framework.name}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(framework.status)}`}>
                          <StatusIcon className="inline h-3 w-3 mr-1" />
                          {getStatusText(framework.status)}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          framework.type === 'mandatory'
                            ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                        }`}>
                          {framework.type === 'mandatory' ? '의무' : '자발적'}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">{framework.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* 요구사항 */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">주요 요구사항</h4>
                      <ul className="space-y-2">
                        {framework.requirements.map((req, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600 dark:text-gray-400">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 감사 정보 */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">감사 정보</h4>
                      <div className="space-y-2 text-sm">
                        {framework.certificationBody && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">인증기관:</span>
                            <span className="text-gray-900 dark:text-white">{framework.certificationBody}</span>
                          </div>
                        )}
                        {framework.lastAudit && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">최근 감사:</span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(framework.lastAudit).toLocaleDateString('ko-KR')}
                            </span>
                          </div>
                        )}
                        {framework.nextAudit && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">다음 감사:</span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(framework.nextAudit).toLocaleDateString('ko-KR')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 관련 문서 */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">관련 문서</h4>
                      <div className="space-y-2">
                        {framework.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center min-w-0 flex-1">
                              <FileText className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                              <span className="text-gray-900 dark:text-white truncate">{doc.name}</span>
                            </div>
                            <Button variant="outline" size="sm" icon={Download} className="ml-2">
                              다운로드
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selectedTab === 'updates' && (
          <div className="space-y-4">
            {filteredUpdates.map((update) => (
              <div
                key={update.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {update.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(update.impact)}`}>
                        {update.impact === 'high' ? '높음' : update.impact === 'medium' ? '보통' : '낮음'} 영향
                      </span>
                      {update.actionRequired && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">
                          조치 필요
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <span>{update.region}</span>
                      <span>•</span>
                      <span>{update.type}</span>
                      <span>•</span>
                      <span>{new Date(update.date).toLocaleDateString('ko-KR')}</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{update.summary}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedTab === 'documents' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="text-center py-12">
              <FileText className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                문서 관리 시스템
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                컴플라이언스 관련 모든 문서를 체계적으로 관리하고 버전을 추적합니다.
              </p>
              <Button variant="primary">
                문서 업로드
              </Button>
            </div>
          </div>
        )}

        {/* CTA 섹션 */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-8 text-center transition-colors">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            전문 컴플라이언스 지원이 필요하신가요?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            규제 전문가들이 복잡한 컴플라이언스 요구사항 충족부터
            감사 준비까지 전 과정을 지원해드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              전문가 상담 예약
            </Button>
            <Button variant="outline" size="lg" icon={ExternalLink}>
              규제 가이드 다운로드
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}