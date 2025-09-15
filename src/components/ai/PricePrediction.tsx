'use client';

import { useState, useEffect } from 'react';
import { Brain, TrendingUp, TrendingDown, AlertTriangle, Target } from 'lucide-react';

interface PredictionData {
  timeframe: '1h' | '24h' | '7d' | '30d';
  predicted_price: number;
  confidence: number;
  trend: 'bullish' | 'bearish' | 'neutral';
  key_factors: string[];
}

interface PricePredictionProps {
  creditId?: string;
  creditName?: string;
  currentPrice?: number;
}

export default function PricePrediction({ creditId, creditName, currentPrice = 25.50 }: PricePredictionProps) {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1h' | '24h' | '7d' | '30d'>('24h');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // AI 예측 데이터 생성 (실제로는 ML 모델 API 호출)
  const generatePredictions = () => {
    setIsAnalyzing(true);

    setTimeout(() => {
      const timeframes: ('1h' | '24h' | '7d' | '30d')[] = ['1h', '24h', '7d', '30d'];

      const newPredictions: PredictionData[] = timeframes.map(timeframe => {
        const multipliers = { '1h': 0.5, '24h': 2, '7d': 8, '30d': 20 };
        const volatility = multipliers[timeframe];

        const priceChange = (Math.random() - 0.5) * volatility;
        const predictedPrice = currentPrice * (1 + priceChange / 100);
        const confidence = Math.max(60, Math.min(95, 85 + (Math.random() - 0.5) * 20));

        const trends: ('bullish' | 'bearish' | 'neutral')[] = ['bullish', 'bearish', 'neutral'];
        const trend = priceChange > 1 ? 'bullish' : priceChange < -1 ? 'bearish' : 'neutral';

        const factorSets = [
          ['EU ETS 가격 상승', '재생에너지 투자 증가', '탄소세 정책 강화'],
          ['글로벌 탄소 수요 증가', 'ESG 투자 확대', '기업 탄소중립 목표'],
          ['시장 변동성 증가', '규제 불확실성', '경제 둔화 우려'],
          ['기술혁신 투자', '국제협약 강화', '탄소시장 확대']
        ];

        return {
          timeframe,
          predicted_price: parseFloat(predictedPrice.toFixed(2)),
          confidence: parseFloat(confidence.toFixed(1)),
          trend,
          key_factors: factorSets[Math.floor(Math.random() * factorSets.length)]
        };
      });

      setPredictions(newPredictions);
      setLastUpdate(new Date());
      setIsAnalyzing(false);
    }, 2000);
  };

  useEffect(() => {
    generatePredictions();
    const interval = setInterval(generatePredictions, 30000); // 30초마다 업데이트
    return () => clearInterval(interval);
  }, [currentPrice]);

  const selectedPrediction = predictions.find(p => p.timeframe === selectedTimeframe);
  const priceDirection = selectedPrediction ?
    (selectedPrediction.predicted_price > currentPrice ? 'up' : 'down') : 'neutral';

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'bullish': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'bearish': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <Target className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Brain className="w-6 h-6 text-purple-600 mr-2" />
          <h3 className="text-lg font-semibold">AI 가격 예측</h3>
        </div>
        {creditName && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">{creditName}</span>
          </div>
        )}
      </div>

      {/* 시간대별 탭 */}
      <div className="flex space-x-2 mb-6">
        {['1h', '24h', '7d', '30d'].map((timeframe) => (
          <button
            key={timeframe}
            onClick={() => setSelectedTimeframe(timeframe as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTimeframe === timeframe
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {timeframe}
          </button>
        ))}
      </div>

      {isAnalyzing ? (
        <div className="text-center py-8">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-lg">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600 mr-3"></div>
            <span className="text-purple-800">AI가 시장을 분석하고 있습니다...</span>
          </div>
        </div>
      ) : selectedPrediction ? (
        <div className="space-y-6">
          {/* 메인 예측 결과 */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">현재가</div>
                <div className="text-2xl font-bold text-gray-800">
                  ${currentPrice.toFixed(2)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">예측가 ({selectedTimeframe})</div>
                <div className={`text-2xl font-bold ${
                  priceDirection === 'up' ? 'text-green-600' :
                  priceDirection === 'down' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  ${selectedPrediction.predicted_price.toFixed(2)}
                </div>
                <div className={`text-sm ${
                  priceDirection === 'up' ? 'text-green-600' :
                  priceDirection === 'down' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {priceDirection === 'up' ? '+' : ''}
                  {((selectedPrediction.predicted_price - currentPrice) / currentPrice * 100).toFixed(1)}%
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">신뢰도</div>
                <div className={`text-2xl font-bold ${getConfidenceColor(selectedPrediction.confidence)}`}>
                  {selectedPrediction.confidence}%
                </div>
              </div>
            </div>
          </div>

          {/* 트렌드 분석 */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-md font-medium">트렌드 분석</h4>
              {getTrendIcon(selectedPrediction.trend)}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">전망:</span>
              <span className={`text-sm font-medium ${
                selectedPrediction.trend === 'bullish' ? 'text-green-600' :
                selectedPrediction.trend === 'bearish' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {selectedPrediction.trend === 'bullish' ? '상승세' :
                 selectedPrediction.trend === 'bearish' ? '하락세' : '중립'}
              </span>
            </div>
          </div>

          {/* 주요 영향 요인 */}
          <div>
            <h4 className="text-md font-medium mb-3">주요 영향 요인</h4>
            <div className="space-y-2">
              {selectedPrediction.key_factors.map((factor, index) => (
                <div key={index} className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 모든 시간대 요약 */}
          <div>
            <h4 className="text-md font-medium mb-3">전체 시간대 요약</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {predictions.map((pred) => (
                <div key={pred.timeframe} className="bg-gray-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">{pred.timeframe}</div>
                  <div className="text-sm font-medium">${pred.predicted_price.toFixed(2)}</div>
                  <div className={`text-xs ${getConfidenceColor(pred.confidence)}`}>
                    {pred.confidence}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 주의사항 */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
              <span className="text-sm font-medium text-yellow-800">투자 주의사항</span>
            </div>
            <p className="text-xs text-yellow-700">
              AI 예측은 참고용이며, 실제 투자 결정 시 추가적인 분석과 전문가 상담을 권장합니다.
              탄소시장은 규제 변화와 정책에 민감하게 반응할 수 있습니다.
            </p>
          </div>

          <div className="text-xs text-gray-500 text-center">
            마지막 분석: {lastUpdate.toLocaleString('ko-KR')}
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 py-8">
          <Brain className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>예측 데이터를 불러오는 중...</p>
        </div>
      )}
    </div>
  );
}