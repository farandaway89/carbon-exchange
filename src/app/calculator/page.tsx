'use client';

import { useState } from 'react';
import { Calculator, ArrowRight, Leaf, Zap, Car, Home, Plane, Factory } from 'lucide-react';
import { Button, LoadingSpinner } from '../../components/ui';
import { Header } from '../../components/common';

interface CalculationResult {
  category: string;
  amount: number;
  unit: string;
  co2Equivalent: number;
}

export default function CalculatorPage() {
  const [results, setResults] = useState<CalculationResult[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [formData, setFormData] = useState({
    // 교통
    carKm: '',
    publicTransportKm: '',
    flightKm: '',

    // 주거
    electricityKwh: '',
    gasUsage: '',

    // 생활
    waterUsage: '',
    wasteKg: '',

    // 소비
    meatConsumption: '',
  });

  const categories = [
    {
      title: '교통 수단',
      icon: Car,
      description: '자동차, 대중교통, 항공 이용량',
      fields: [
        { key: 'carKm', label: '자동차 (월 km)', placeholder: '예: 1000' },
        { key: 'publicTransportKm', label: '대중교통 (월 km)', placeholder: '예: 500' },
        { key: 'flightKm', label: '항공 (연 km)', placeholder: '예: 10000' },
      ]
    },
    {
      title: '주거 에너지',
      icon: Home,
      description: '전기, 가스 사용량',
      fields: [
        { key: 'electricityKwh', label: '전기 (월 kWh)', placeholder: '예: 350' },
        { key: 'gasUsage', label: '가스 (월 m³)', placeholder: '예: 80' },
      ]
    },
    {
      title: '생활 패턴',
      icon: Leaf,
      description: '물 사용량, 폐기물 배출',
      fields: [
        { key: 'waterUsage', label: '물 사용량 (월 L)', placeholder: '예: 8000' },
        { key: 'wasteKg', label: '폐기물 (월 kg)', placeholder: '예: 50' },
      ]
    },
    {
      title: '소비 패턴',
      icon: Factory,
      description: '육류 소비량',
      fields: [
        { key: 'meatConsumption', label: '육류 소비 (주 회)', placeholder: '예: 7' },
      ]
    }
  ];

  const emissionFactors = {
    carKm: 0.12, // kg CO2/km (소형차 기준)
    publicTransportKm: 0.04, // kg CO2/km
    flightKm: 0.255, // kg CO2/km
    electricityKwh: 0.46, // kg CO2/kWh (한국 전력 기준)
    gasUsage: 2.03, // kg CO2/m³
    waterUsage: 0.0004, // kg CO2/L
    wasteKg: 0.5, // kg CO2/kg
    meatConsumption: 6.61, // kg CO2/회 (소고기 기준)
  };

  const handleInputChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const calculateFootprint = () => {
    setIsCalculating(true);

    // 계산 시뮬레이션
    setTimeout(() => {
      const newResults: CalculationResult[] = [];

      Object.entries(formData).forEach(([key, value]) => {
        if (value && !isNaN(Number(value))) {
          const amount = Number(value);
          const factor = emissionFactors[key as keyof typeof emissionFactors];
          const co2 = amount * factor;

          if (co2 > 0) {
            newResults.push({
              category: getCategoryName(key),
              amount,
              unit: getUnit(key),
              co2Equivalent: co2
            });
          }
        }
      });

      setResults(newResults);
      setIsCalculating(false);
    }, 2000);
  };

  const getCategoryName = (key: string): string => {
    const names: { [key: string]: string } = {
      carKm: '자동차',
      publicTransportKm: '대중교통',
      flightKm: '항공',
      electricityKwh: '전기',
      gasUsage: '가스',
      waterUsage: '물 사용',
      wasteKg: '폐기물',
      meatConsumption: '육류 소비',
    };
    return names[key] || key;
  };

  const getUnit = (key: string): string => {
    const units: { [key: string]: string } = {
      carKm: 'km/월',
      publicTransportKm: 'km/월',
      flightKm: 'km/년',
      electricityKwh: 'kWh/월',
      gasUsage: 'm³/월',
      waterUsage: 'L/월',
      wasteKg: 'kg/월',
      meatConsumption: '회/주',
    };
    return units[key] || '';
  };

  const totalCO2 = results.reduce((sum, result) => sum + result.co2Equivalent, 0);
  const monthlyTotal = totalCO2 * 12 / 1000; // 연간 톤 단위

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
              <Calculator className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            탄소발자국 계산기
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            일상생활에서 배출하는 탄소량을 정확히 측정하고,
            탄소중립을 위한 실질적인 계획을 세워보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 입력 폼 */}
          <div className="lg:col-span-2 space-y-8">
            {categories.map((category) => (
              <div key={category.title} className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-6 transition-colors">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg mr-3">
                    <category.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.fields.map((field) => (
                    <div key={field.key}>
                      <label
                        htmlFor={field.key}
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.key}
                        type="number"
                        value={formData[field.key as keyof typeof formData]}
                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                 bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                                 focus:ring-2 focus:ring-green-500 focus:border-transparent
                                 transition-colors"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="text-center">
              <Button
                onClick={calculateFootprint}
                disabled={isCalculating}
                loading={isCalculating}
                variant="primary"
                size="lg"
                icon={Calculator}
                className="px-8"
              >
                탄소발자국 계산하기
              </Button>
            </div>
          </div>

          {/* 결과 패널 */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-6 sticky top-6 transition-colors">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                <Leaf className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
                계산 결과
              </h3>

              {isCalculating ? (
                <div className="text-center py-8">
                  <LoadingSpinner size="lg" className="mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-300">계산 중...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-6">
                  {/* 총 배출량 */}
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
                    <p className="text-sm text-green-600 dark:text-green-400 mb-1">연간 총 배출량</p>
                    <p className="text-3xl font-bold text-green-700 dark:text-green-300">
                      {monthlyTotal.toFixed(2)} 톤
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">CO2 equivalent</p>
                  </div>

                  {/* 카테고리별 상세 */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 dark:text-white">카테고리별 배출량</h4>
                    {results.map((result, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600 last:border-0">
                        <div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {result.category}
                          </span>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {result.amount} {result.unit}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                          {result.co2Equivalent.toFixed(1)} kg
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 권장사항 */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
                      감축 권장사항
                    </h4>
                    <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                      <li>• 대중교통 이용 늘리기</li>
                      <li>• 에너지 효율 가전제품 사용</li>
                      <li>• 재생에너지 전환 검토</li>
                      <li>• 탄소배출권 구매로 상쇄</li>
                    </ul>
                  </div>

                  <Button
                    variant="outline"
                    size="md"
                    icon={ArrowRight}
                    className="w-full"
                  >
                    상쇄 계획 세우기
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>데이터를 입력하고<br />계산 버튼을 눌러주세요</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}