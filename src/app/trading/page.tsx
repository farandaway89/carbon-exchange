'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, TrendingDown, Globe, Wallet } from 'lucide-react';

interface CarbonCredit {
  id: string;
  name: string;
  type: string;
  price: number;
  change: number;
  volume: number;
  verified: boolean;
  location: string;
}

const mockCarbonCredits: CarbonCredit[] = [
  {
    id: '1',
    name: 'Green Forest Carbon Credit',
    type: 'Forestry',
    price: 25.50,
    change: 2.5,
    volume: 150000,
    verified: true,
    location: 'Brazil'
  },
  {
    id: '2',
    name: 'Solar Energy Carbon Offset',
    type: 'Renewable Energy',
    price: 32.80,
    change: -1.2,
    volume: 89000,
    verified: true,
    location: 'India'
  },
  {
    id: '3',
    name: 'Wind Power Credit',
    type: 'Renewable Energy',
    price: 28.90,
    change: 4.1,
    volume: 200000,
    verified: true,
    location: 'Denmark'
  },
  {
    id: '4',
    name: 'Methane Capture Project',
    type: 'Industrial',
    price: 45.20,
    change: -0.8,
    volume: 75000,
    verified: true,
    location: 'USA'
  }
];

export default function TradingPage() {
  const [selectedCredit, setSelectedCredit] = useState<CarbonCredit | null>(null);
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const [walletConnected, setWalletConnected] = useState(false);

  const handleConnectWallet = () => {
    setWalletConnected(true);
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
              <h1 className="text-2xl font-bold text-gray-900">탄소배출권 거래</h1>
            </div>
            <div className="flex items-center space-x-4">
              {walletConnected ? (
                <div className="flex items-center bg-green-100 px-4 py-2 rounded-lg">
                  <Wallet className="h-4 w-4 text-green-600 mr-2" />
                  <span className="text-green-800 text-sm">지갑 연결됨</span>
                </div>
              ) : (
                <button 
                  onClick={handleConnectWallet}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  지갑 연결
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Market Data */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-6">탄소배출권 시장</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">이름</th>
                      <th className="text-left py-3 px-4">유형</th>
                      <th className="text-right py-3 px-4">가격 (USD)</th>
                      <th className="text-right py-3 px-4">변동률</th>
                      <th className="text-right py-3 px-4">거래량</th>
                      <th className="text-left py-3 px-4">위치</th>
                      <th className="text-center py-3 px-4">거래</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockCarbonCredits.map((credit) => (
                      <tr key={credit.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                            <span className="font-medium">{credit.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{credit.type}</td>
                        <td className="py-4 px-4 text-right font-medium">${credit.price}</td>
                        <td className="py-4 px-4 text-right">
                          <div className={`flex items-center justify-end ${credit.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {credit.change >= 0 ? (
                              <TrendingUp className="h-4 w-4 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 mr-1" />
                            )}
                            {Math.abs(credit.change)}%
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right text-gray-600">
                          {credit.volume.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-gray-600">{credit.location}</td>
                        <td className="py-4 px-4 text-center">
                          <button 
                            onClick={() => setSelectedCredit(credit)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                          >
                            거래
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">
                {selectedCredit ? selectedCredit.name : '거래할 배출권을 선택하세요'}
              </h3>

              {selectedCredit ? (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">현재 가격</span>
                      <span className="font-semibold">${selectedCredit.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">유형</span>
                      <span>{selectedCredit.type}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button 
                      onClick={() => setOrderType('buy')}
                      className={`flex-1 py-2 px-4 rounded ${
                        orderType === 'buy' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      매수
                    </button>
                    <button 
                      onClick={() => setOrderType('sell')}
                      className={`flex-1 py-2 px-4 rounded ${
                        orderType === 'sell' 
                          ? 'bg-red-600 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      매도
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      수량
                    </label>
                    <input 
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2"
                      placeholder="거래할 톤 수를 입력하세요"
                    />
                  </div>

                  {amount && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">총 금액</span>
                        <span className="font-semibold">
                          ${(parseFloat(amount) * selectedCredit.price).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">수수료 (0.25%)</span>
                        <span>
                          ${((parseFloat(amount) * selectedCredit.price) * 0.0025).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  <button 
                    disabled={!walletConnected || !amount}
                    className={`w-full py-3 px-4 rounded-lg font-medium ${
                      walletConnected && amount
                        ? orderType === 'buy' 
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {!walletConnected 
                      ? '지갑을 먼저 연결하세요' 
                      : `${orderType === 'buy' ? '매수' : '매도'} 주문`
                    }
                  </button>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Globe className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>거래할 탄소배출권을<br />선택해주세요</p>
                </div>
              )}
            </div>

            {/* Portfolio Summary */}
            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">내 포트폴리오</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">총 보유량</span>
                  <span className="font-medium">1,250 톤</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">평균 매입가</span>
                  <span className="font-medium">$28.40</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">현재 가치</span>
                  <span className="font-medium text-green-600">$35,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">수익률</span>
                  <span className="font-medium text-green-600">+8.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}