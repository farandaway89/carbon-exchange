'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Globe, Award, TrendingUp, FileText, CheckCircle } from 'lucide-react';

interface ESGData {
  category: string;
  score: number;
  trend: 'up' | 'down' | 'stable';
  metrics: {
    name: string;
    value: string;
    unit: string;
  }[];
}

const mockESGData: ESGData[] = [
  {
    category: 'Environmental',
    score: 85,
    trend: 'up',
    metrics: [
      { name: 'CO2 배출량', value: '15,420', unit: 'tCO2eq' },
      { name: '재생에너지 비율', value: '67', unit: '%' },
      { name: '물 사용량', value: '8,950', unit: 'm³' },
      { name: '폐기물 재활용률', value: '89', unit: '%' }
    ]
  },
  {
    category: 'Social',
    score: 78,
    trend: 'stable',
    metrics: [
      { name: '직원 만족도', value: '4.2', unit: '/5.0' },
      { name: '다양성 지수', value: '72', unit: '%' },
      { name: '안전사고 건수', value: '3', unit: '건/년' },
      { name: '교육 투자', value: '2,340', unit: '시간/년' }
    ]
  },
  {
    category: 'Governance',
    score: 92,
    trend: 'up',
    metrics: [
      { name: '이사회 독립성', value: '80', unit: '%' },
      { name: '내부통제 점수', value: '95', unit: '/100' },
      { name: '컴플라이언스 교육', value: '100', unit: '%' },
      { name: '투명성 지수', value: '88', unit: '/100' }
    ]
  }
];

export default function ESGPage() {
  const [selectedCategory, setSelectedCategory] = useState<ESGData | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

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
              <h1 className="text-2xl font-bold text-gray-900">ESG 관리</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {mockESGData.map((data, index) => (
            <div 
              key={data.category} 
              className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedCategory(data)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{data.category}</h3>
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              
              <div className="flex items-end justify-between">
                <div>
                  <div className={`text-3xl font-bold ${getScoreColor(data.score)}`}>
                    {data.score}
                  </div>
                  <div className="text-sm text-gray-500">점수</div>
                </div>
                
                <div className={`p-2 rounded-full ${getScoreBackground(data.score)}`}>
                  <div className={`text-2xl font-bold ${getScoreColor(data.score)}`}>
                    {data.score >= 90 ? 'A+' : data.score >= 80 ? 'A' : data.score >= 70 ? 'B' : 'C'}
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className={`h-4 w-4 mr-1 ${data.trend === 'up' ? 'text-green-600' : 'text-gray-400'}`} />
                <span className="text-gray-600">
                  {data.trend === 'up' ? '개선됨' : data.trend === 'down' ? '하락' : '안정'}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Detailed Metrics */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-6">상세 지표</h2>
              
              {selectedCategory ? (
                <div>
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">
                      {selectedCategory.category} 카테고리
                    </h3>
                    <div className="flex items-center">
                      <span className="text-3xl font-bold text-blue-600 mr-2">
                        {selectedCategory.score}
                      </span>
                      <span className="text-blue-600">/ 100점</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedCategory.metrics.map((metric, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-gray-900">{metric.name}</h4>
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">
                          {metric.value}
                          <span className="text-sm text-gray-500 ml-1">{metric.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    위의 ESG 카테고리를 선택하여<br />
                    상세 지표를 확인하세요
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Reports & Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* ESG Report */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">ESG 보고서</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">2024 Q3 ESG 보고서</div>
                    <div className="text-sm text-gray-500">2024.09.01</div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    다운로드
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">2024 Q2 ESG 보고서</div>
                    <div className="text-sm text-gray-500">2024.06.01</div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    다운로드
                  </button>
                </div>
              </div>
              
              <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg">
                새 보고서 생성
              </button>
            </div>

            {/* Carbon Credits Integration */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">탄소배출권 통합</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">현재 배출량</span>
                  <span className="font-medium">15,420 tCO2eq</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">보유 배출권</span>
                  <span className="font-medium text-green-600">18,200 tCO2eq</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">잉여분</span>
                  <span className="font-medium text-green-600">+2,780 tCO2eq</span>
                </div>
              </div>
              
              <Link 
                href="/trading" 
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg block text-center"
              >
                배출권 거래하기
              </Link>
            </div>

            {/* Certification */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">인증 현황</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm">ISO 14001 환경경영시스템</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm">GRI Standards 보고</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm">TCFD 권고안 준수</span>
                </div>
                <div className="flex items-center">
                  <div className="h-5 w-5 border-2 border-gray-300 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-500">SBTi 목표 설정 (진행중)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}