'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Activity, Zap, Target } from 'lucide-react';

interface ChartDataPoint {
  time: string;
  price: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  close: number;
}

interface TechnicalIndicator {
  name: string;
  value: number;
  signal: 'buy' | 'sell' | 'hold';
  strength: number;
}

interface AdvancedChartProps {
  creditId?: string;
  creditName?: string;
  currentPrice?: number;
}

export default function AdvancedChart({ creditId, creditName, currentPrice = 25.50 }: AdvancedChartProps) {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M'>('1D');
  const [indicators, setIndicators] = useState<TechnicalIndicator[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndicator, setSelectedIndicator] = useState<string>('RSI');

  // 차트 데이터 생성
  const generateChartData = () => {
    setIsLoading(true);

    setTimeout(() => {
      const periods = { '1D': 24, '1W': 7 * 24, '1M': 30 * 24, '3M': 90 * 24 };
      const dataPoints = periods[timeframe];

      const data: ChartDataPoint[] = [];
      let basePrice = currentPrice;

      for (let i = dataPoints; i >= 0; i--) {
        const time = new Date(Date.now() - i * 60 * 60 * 1000).toISOString();
        const volatility = 0.02; // 2% 변동성

        const open = basePrice;
        const change = (Math.random() - 0.5) * volatility * basePrice;
        const close = Math.max(1, open + change);
        const high = Math.max(open, close) * (1 + Math.random() * 0.01);
        const low = Math.min(open, close) * (1 - Math.random() * 0.01);
        const volume = Math.floor(Math.random() * 10000) + 1000;

        data.push({
          time,
          price: parseFloat(close.toFixed(2)),
          volume,
          high: parseFloat(high.toFixed(2)),
          low: parseFloat(low.toFixed(2)),
          open: parseFloat(open.toFixed(2)),
          close: parseFloat(close.toFixed(2))
        });

        basePrice = close;
      }

      setChartData(data);
      generateIndicators(data);
      setIsLoading(false);
    }, 1000);
  };

  // 기술적 지표 생성
  const generateIndicators = (data: ChartDataPoint[]) => {
    const indicators: TechnicalIndicator[] = [
      {
        name: 'RSI',
        value: Math.random() * 100,
        signal: Math.random() > 0.6 ? 'buy' : Math.random() > 0.3 ? 'sell' : 'hold',
        strength: Math.random() * 100
      },
      {
        name: 'MACD',
        value: (Math.random() - 0.5) * 2,
        signal: Math.random() > 0.6 ? 'buy' : Math.random() > 0.3 ? 'sell' : 'hold',
        strength: Math.random() * 100
      },
      {
        name: 'Bollinger Bands',
        value: Math.random() * 100,
        signal: Math.random() > 0.6 ? 'buy' : Math.random() > 0.3 ? 'sell' : 'hold',
        strength: Math.random() * 100
      },
      {
        name: 'Moving Average',
        value: currentPrice * (1 + (Math.random() - 0.5) * 0.1),
        signal: Math.random() > 0.6 ? 'buy' : Math.random() > 0.3 ? 'sell' : 'hold',
        strength: Math.random() * 100
      }
    ];

    setIndicators(indicators);
  };

  useEffect(() => {
    generateChartData();
  }, [timeframe, currentPrice]);

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'buy': return 'text-green-600 bg-green-100';
      case 'sell': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSignalIcon = (signal: string) => {
    switch (signal) {
      case 'buy': return <TrendingUp className="w-4 h-4" />;
      case 'sell': return <TrendingDown className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const priceChange = chartData.length > 1 ?
    chartData[chartData.length - 1].price - chartData[chartData.length - 2].price : 0;
  const priceChangePercent = chartData.length > 1 ?
    (priceChange / chartData[chartData.length - 2].price) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <BarChart3 className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold">고급 차트 분석</h3>
        </div>
        {creditName && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">{creditName}</span>
          </div>
        )}
      </div>

      {/* 시간대 선택 */}
      <div className="flex space-x-2 mb-6">
        {['1D', '1W', '1M', '3M'].map((tf) => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              timeframe === tf
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-lg">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mr-3"></div>
            <span className="text-blue-800">차트 데이터를 로딩하고 있습니다...</span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 가격 정보 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 mb-1">현재가</div>
              <div className="text-xl font-bold">${currentPrice.toFixed(2)}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 mb-1">변동</div>
              <div className={`text-xl font-bold ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}
              </div>
              <div className={`text-xs ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ({priceChangePercent >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%)
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 mb-1">고가</div>
              <div className="text-xl font-bold text-blue-600">
                ${Math.max(...chartData.map(d => d.high)).toFixed(2)}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 mb-1">저가</div>
              <div className="text-xl font-bold text-purple-600">
                ${Math.min(...chartData.map(d => d.low)).toFixed(2)}
              </div>
            </div>
          </div>

          {/* 차트 시뮬레이션 (실제로는 실시간 차트 라이브러리 사용) */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6">
            <div className="h-64 flex items-end justify-between space-x-1">
              {chartData.slice(-20).map((point, index) => {
                const maxPrice = Math.max(...chartData.slice(-20).map(d => d.price));
                const minPrice = Math.min(...chartData.slice(-20).map(d => d.price));
                const height = ((point.price - minPrice) / (maxPrice - minPrice)) * 200 + 20;
                const isUp = index === 0 || point.price >= chartData[chartData.length - 20 + index - 1]?.price;

                return (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className={`w-full rounded-t transition-all duration-300 ${
                        isUp ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ height: `${height}px` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            <div className="text-center text-xs text-gray-500 mt-2">
              실시간 가격 차트 (최근 20 데이터 포인트)
            </div>
          </div>

          {/* 기술적 지표 */}
          <div>
            <h4 className="text-md font-medium mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-yellow-600" />
              기술적 지표
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {indicators.map((indicator, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-medium">{indicator.name}</div>
                    <div className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSignalColor(indicator.signal)}`}>
                      {getSignalIcon(indicator.signal)}
                      <span className="ml-1 capitalize">{indicator.signal}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    값: {indicator.value.toFixed(2)}
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>신호 강도</span>
                      <span>{indicator.strength.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          indicator.signal === 'buy' ? 'bg-green-500' :
                          indicator.signal === 'sell' ? 'bg-red-500' : 'bg-gray-400'
                        }`}
                        style={{ width: `${indicator.strength}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 거래량 분석 */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="text-md font-medium mb-3 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-green-600" />
              거래량 분석
            </h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-sm text-gray-600">평균 거래량</div>
                <div className="text-lg font-semibold text-blue-600">
                  {Math.floor(chartData.reduce((sum, d) => sum + d.volume, 0) / chartData.length).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">최고 거래량</div>
                <div className="text-lg font-semibold text-green-600">
                  {Math.max(...chartData.map(d => d.volume)).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">총 거래량</div>
                <div className="text-lg font-semibold text-purple-600">
                  {chartData.reduce((sum, d) => sum + d.volume, 0).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* 종합 분석 */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-md font-medium mb-2 text-blue-800">종합 분석 결과</h4>
            <div className="space-y-2 text-sm text-blue-700">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                현재 기술적 지표는 {indicators.filter(i => i.signal === 'buy').length}개 매수, {indicators.filter(i => i.signal === 'sell').length}개 매도 신호
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                {timeframe} 기간 동안 {priceChangePercent >= 0 ? '상승' : '하락'} 추세 지속
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                거래량은 평균 대비 {Math.random() > 0.5 ? '높은' : '보통'} 수준
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}