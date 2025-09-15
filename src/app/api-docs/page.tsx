'use client';

import { useState } from 'react';
import { Code, Book, PlayCircle, Key, Shield, Globe, Copy, Check, ExternalLink, Download, FileText } from 'lucide-react';
import { Header } from '../../components/common';
import { Button } from '../../components/ui';

interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  category: string;
  auth: boolean;
  parameters?: { name: string; type: string; required: boolean; description: string }[];
  response: string;
  example: {
    request?: string;
    response: string;
  };
}

interface SDKExample {
  language: string;
  code: string;
}

const apiEndpoints: APIEndpoint[] = [
  {
    method: 'GET',
    path: '/api/v1/credits',
    description: '탄소배출권 목록 조회',
    category: 'Trading',
    auth: true,
    parameters: [
      { name: 'limit', type: 'number', required: false, description: '조회할 개수 (기본값: 20)' },
      { name: 'offset', type: 'number', required: false, description: '시작 위치 (기본값: 0)' },
      { name: 'type', type: 'string', required: false, description: '크레딧 유형 필터' },
      { name: 'status', type: 'string', required: false, description: '상태 필터 (active, retired, pending)' }
    ],
    response: 'Array<CarbonCredit>',
    example: {
      response: `{
  "success": true,
  "data": [
    {
      "id": "cc_123456",
      "projectName": "브라질 아마존 산림보전",
      "type": "REDD+",
      "vintage": "2024",
      "quantity": 1000,
      "price": 85.50,
      "certification": "VCS",
      "status": "active",
      "country": "BR",
      "coordinates": [-3.4653, -62.2159],
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 1247,
    "limit": 20,
    "offset": 0
  }
}`
    }
  },
  {
    method: 'POST',
    path: '/api/v1/orders',
    description: '탄소배출권 주문 생성',
    category: 'Trading',
    auth: true,
    parameters: [
      { name: 'creditId', type: 'string', required: true, description: '구매할 크레딧 ID' },
      { name: 'quantity', type: 'number', required: true, description: '구매 수량' },
      { name: 'orderType', type: 'string', required: true, description: '주문 타입 (market, limit)' },
      { name: 'price', type: 'number', required: false, description: '지정가 주문시 가격' }
    ],
    response: 'Order',
    example: {
      request: `{
  "creditId": "cc_123456",
  "quantity": 100,
  "orderType": "market"
}`,
      response: `{
  "success": true,
  "data": {
    "orderId": "ord_789012",
    "status": "pending",
    "totalAmount": 8550.00,
    "fees": 21.38,
    "estimatedSettlement": "2024-01-16T10:30:00Z"
  }
}`
    }
  },
  {
    method: 'GET',
    path: '/api/v1/portfolio',
    description: '포트폴리오 조회',
    category: 'Portfolio',
    auth: true,
    response: 'Portfolio',
    example: {
      response: `{
  "success": true,
  "data": {
    "totalValue": 125400.50,
    "totalCredits": 1450,
    "unrealizedGain": 12540.25,
    "holdings": [
      {
        "creditId": "cc_123456",
        "quantity": 100,
        "averagePrice": 82.30,
        "currentPrice": 85.50,
        "unrealizedGain": 320.00
      }
    ]
  }
}`
    }
  },
  {
    method: 'GET',
    path: '/api/v1/market/prices',
    description: '시장 가격 데이터 조회',
    category: 'Market Data',
    auth: false,
    parameters: [
      { name: 'symbol', type: 'string', required: false, description: '특정 크레딧 유형' },
      { name: 'timeframe', type: 'string', required: false, description: '시간 범위 (1h, 1d, 1w, 1m)' }
    ],
    response: 'MarketData',
    example: {
      response: `{
  "success": true,
  "data": {
    "currentPrice": 85.50,
    "change24h": 2.15,
    "changePercent24h": 2.58,
    "volume24h": 1250000,
    "high24h": 87.20,
    "low24h": 83.10,
    "marketCap": 12400000000
  }
}`
    }
  },
  {
    method: 'POST',
    path: '/api/v1/carbon-calculator',
    description: '탄소발자국 계산',
    category: 'ESG Tools',
    auth: true,
    parameters: [
      { name: 'category', type: 'string', required: true, description: '계산 카테고리 (transport, energy, etc.)' },
      { name: 'data', type: 'object', required: true, description: '계산에 필요한 데이터' }
    ],
    response: 'CarbonCalculation',
    example: {
      request: `{
  "category": "transport",
  "data": {
    "distance": 1000,
    "fuelType": "gasoline",
    "vehicleType": "car"
  }
}`,
      response: `{
  "success": true,
  "data": {
    "emissions": 235.6,
    "unit": "kgCO2eq",
    "breakdown": {
      "fuel": 215.3,
      "manufacturing": 20.3
    },
    "recommendations": [
      "전기차 사용시 82% 감축 가능",
      "대중교통 이용시 65% 감축 가능"
    ]
  }
}`
    }
  }
];

const sdkExamples: SDKExample[] = [
  {
    language: 'JavaScript',
    code: `// npm install @carbon-exchange/sdk
import { CarbonExchangeSDK } from '@carbon-exchange/sdk';

const client = new CarbonExchangeSDK({
  apiKey: 'your-api-key',
  environment: 'production' // or 'sandbox'
});

// 탄소배출권 목록 조회
const credits = await client.credits.list({
  limit: 10,
  type: 'REDD+'
});

// 주문 생성
const order = await client.orders.create({
  creditId: 'cc_123456',
  quantity: 100,
  orderType: 'market'
});

console.log('Order created:', order.orderId);`
  },
  {
    language: 'Python',
    code: `# pip install carbon-exchange-sdk
from carbon_exchange import CarbonExchangeClient

client = CarbonExchangeClient(
    api_key='your-api-key',
    environment='production'  # or 'sandbox'
)

# 탄소배출권 목록 조회
credits = client.credits.list(limit=10, type='REDD+')

# 주문 생성
order = client.orders.create(
    credit_id='cc_123456',
    quantity=100,
    order_type='market'
)

print(f'Order created: {order.order_id}')`
  },
  {
    language: 'cURL',
    code: `# 탄소배출권 목록 조회
curl -X GET "https://api.carbon-exchange.com/v1/credits?limit=10&type=REDD%2B" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json"

# 주문 생성
curl -X POST "https://api.carbon-exchange.com/v1/orders" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "creditId": "cc_123456",
    "quantity": 100,
    "orderType": "market"
  }'`
  }
];

export default function APIDocsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Trading');
  const [selectedLanguage, setSelectedLanguage] = useState('JavaScript');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const categories = ['Trading', 'Portfolio', 'Market Data', 'ESG Tools'];

  const filteredEndpoints = apiEndpoints.filter(
    endpoint => endpoint.category === selectedCategory
  );

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'POST': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'PUT': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'DELETE': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-full">
              <Code className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            API 문서 및 개발자 센터
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            탄소배출권 거래 플랫폼의 RESTful API를 활용하여 자동화된 거래,
            포트폴리오 관리, ESG 데이터 통합 솔루션을 구축하세요.
          </p>
        </div>

        {/* 퀵 스타트 섹션 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center mb-4">
              <Key className="h-6 w-6 text-green-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">1. API 키 발급</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              개발자 대시보드에서 API 키를 발급받아 인증을 설정하세요.
            </p>
            <Button variant="primary" size="sm">
              API 키 발급
            </Button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center mb-4">
              <Book className="h-6 w-6 text-blue-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">2. SDK 설치</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              다양한 프로그래밍 언어로 제공되는 SDK를 설치하세요.
            </p>
            <Button variant="outline" size="sm" icon={Download}>
              SDK 다운로드
            </Button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
            <div className="flex items-center mb-4">
              <PlayCircle className="h-6 w-6 text-purple-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">3. 테스트 실행</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              샌드박스 환경에서 API 호출을 테스트해보세요.
            </p>
            <Button variant="secondary" size="sm">
              API 테스터
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 사이드바 */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">API 카테고리</h3>
              <nav className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === category
                        ? 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </nav>

              <div className="mt-8">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">리소스</h4>
                <div className="space-y-2">
                  <a href="#" className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <FileText className="h-4 w-4 mr-2" />
                    OpenAPI 스펙
                  </a>
                  <a href="#" className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Postman 컬렉션
                  </a>
                  <a href="#" className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <Globe className="h-4 w-4 mr-2" />
                    상태 페이지
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 메인 콘텐츠 */}
          <div className="lg:col-span-3 space-y-8">
            {/* SDK 예제 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft transition-colors">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">SDK 예제 코드</h3>
                  <div className="flex space-x-2">
                    {sdkExamples.map((example) => (
                      <Button
                        key={example.language}
                        variant={selectedLanguage === example.language ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedLanguage(example.language)}
                      >
                        {example.language}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6">
                {sdkExamples
                  .filter(example => example.language === selectedLanguage)
                  .map((example, index) => (
                    <div key={index} className="relative">
                      <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                        <code>{example.code}</code>
                      </pre>
                      <button
                        onClick={() => copyToClipboard(example.code, `sdk-${example.language}`)}
                        className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded"
                      >
                        {copiedCode === `sdk-${example.language}` ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4 text-gray-300" />
                        )}
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            {/* API 엔드포인트 */}
            <div className="space-y-6">
              {filteredEndpoints.map((endpoint, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-soft transition-colors">
                  <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getMethodColor(endpoint.method)}`}>
                          {endpoint.method}
                        </span>
                        <code className="text-lg font-mono text-gray-900 dark:text-white">
                          {endpoint.path}
                        </code>
                        {endpoint.auth && (
                          <Shield className="h-4 w-4 text-yellow-500" />
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{endpoint.description}</p>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* 파라미터 */}
                    {endpoint.parameters && endpoint.parameters.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Parameters</h4>
                        <div className="space-y-2">
                          {endpoint.parameters.map((param, paramIndex) => (
                            <div key={paramIndex} className="flex items-start space-x-4 text-sm">
                              <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-indigo-600 dark:text-indigo-400 min-w-0 flex-shrink-0">
                                {param.name}
                              </code>
                              <span className={`px-2 py-1 rounded text-xs ${
                                param.required
                                  ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                              }`}>
                                {param.type}
                              </span>
                              <span className={`text-xs ${
                                param.required ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
                              }`}>
                                {param.required ? 'required' : 'optional'}
                              </span>
                              <span className="text-gray-600 dark:text-gray-400 flex-1">
                                {param.description}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 응답 예제 */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Response</h4>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {endpoint.example.request && (
                          <div>
                            <h5 className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Request Example</h5>
                            <div className="relative">
                              <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-3 rounded text-xs overflow-x-auto">
                                <code>{endpoint.example.request}</code>
                              </pre>
                              <button
                                onClick={() => copyToClipboard(endpoint.example.request!, `req-${index}`)}
                                className="absolute top-1 right-1 p-1 bg-gray-700 hover:bg-gray-600 rounded"
                              >
                                {copiedCode === `req-${index}` ? (
                                  <Check className="h-3 w-3 text-green-400" />
                                ) : (
                                  <Copy className="h-3 w-3 text-gray-300" />
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                        <div>
                          <h5 className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Response Example</h5>
                          <div className="relative">
                            <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-3 rounded text-xs overflow-x-auto">
                              <code>{endpoint.example.response}</code>
                            </pre>
                            <button
                              onClick={() => copyToClipboard(endpoint.example.response, `res-${index}`)}
                              className="absolute top-1 right-1 p-1 bg-gray-700 hover:bg-gray-600 rounded"
                            >
                              {copiedCode === `res-${index}` ? (
                                <Check className="h-3 w-3 text-green-400" />
                              ) : (
                                <Copy className="h-3 w-3 text-gray-300" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 지원 섹션 */}
        <div className="mt-12 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-8 text-center transition-colors">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            개발 지원이 필요하신가요?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            전담 개발자 지원팀이 API 통합부터 고급 기능 구현까지
            모든 과정에서 도움을 드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              개발자 지원 요청
            </Button>
            <Button variant="outline" size="lg">
              커뮤니티 포럼
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}