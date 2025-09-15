'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, TrendingDown, Globe, Wallet, AlertCircle, CheckCircle, BarChart3, Brain, Activity } from 'lucide-react';
import { useWeb3Context } from '../../contexts/Web3Context';
import { CarbonCredit, Transaction, Notification } from '../../types';
import OrderBook from '../../components/trading/OrderBook';
import PricePrediction from '../../components/ai/PricePrediction';
import AdvancedChart from '../../components/analytics/AdvancedChart';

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
  const { account, balance, connectWallet, connectSimulation, isConnecting, error, isConnected } = useWeb3Context();
  const [selectedCredit, setSelectedCredit] = useState<CarbonCredit | null>(null);
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [activeTab, setActiveTab] = useState<'trading' | 'orderbook' | 'prediction' | 'chart'>('trading');

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const executeOrder = async () => {
    if (!selectedCredit || !amount || !isConnected) return;

    setIsProcessing(true);
    
    try {
      // 시뮬레이션: 실제로는 스마트 컨트랙트 호출
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newTransaction: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type: orderType,
        creditId: selectedCredit.id,
        amount: parseFloat(amount),
        price: selectedCredit.price,
        timestamp: new Date(),
        status: Math.random() > 0.1 ? 'completed' : 'failed' // 90% 성공률
      };

      setTransactions(prev => [newTransaction, ...prev]);
      
      if (newTransaction.status === 'completed') {
        showNotification('success', `${orderType === 'buy' ? '매수' : '매도'} 주문이 성공적으로 완료되었습니다.`);
        setAmount('');
        setSelectedCredit(null);
      } else {
        showNotification('error', '거래 처리 중 오류가 발생했습니다. 다시 시도해 주세요.');
      }
    } catch (error: unknown) {
      showNotification('error', error instanceof Error ? error.message : String(error) || '거래 실행에 실패했습니다.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center ${
          notification.type === 'success' 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
        }`}>
          {notification.type === 'success' ? (
            <CheckCircle className="h-5 w-5 mr-2" />
          ) : (
            <AlertCircle className="h-5 w-5 mr-2" />
          )}
          {notification.message}
        </div>
      )}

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
              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}
              {isConnected ? (
                <div className="flex items-center bg-green-100 px-4 py-2 rounded-lg">
                  <Wallet className="h-4 w-4 text-green-600 mr-2" />
                  <div className="text-green-800">
                    <div className="text-sm font-medium">{formatAddress(account!)}</div>
                    <div className="text-xs">{parseFloat(balance!).toFixed(4)} ETH</div>
                  </div>
                </div>
              ) : (
                <div className="flex space-x-2">
                  <button 
                    onClick={connectWallet}
                    disabled={isConnecting}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-lg flex items-center text-sm"
                  >
                    {isConnecting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        연결 중...
                      </>
                    ) : (
                      'MetaMask'
                    )}
                  </button>
                  <button 
                    onClick={connectSimulation}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm"
                  >
                    시뮬레이션
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Advanced Features Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('trading')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'trading'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                기본 거래
              </button>
              <button
                onClick={() => setActiveTab('orderbook')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === 'orderbook'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Activity className="w-4 h-4 mr-2" />
                실시간 호가창
              </button>
              <button
                onClick={() => setActiveTab('prediction')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === 'prediction'
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Brain className="w-4 h-4 mr-2" />
                AI 가격 예측
              </button>
              <button
                onClick={() => setActiveTab('chart')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === 'chart'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                고급 차트 분석
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'trading' && (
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
                            선택
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Transactions */}
            {transactions.length > 0 && (
              <div className="mt-6 bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">최근 거래 내역</h3>
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className={`text-sm font-medium ${transaction.type === 'buy' ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.type === 'buy' ? '매수' : '매도'} {transaction.amount} tCO2eq
                        </div>
                        <div className="text-xs text-gray-500">
                          ${transaction.price}/tCO2eq - {transaction.timestamp.toLocaleString('ko-KR')}
                        </div>
                      </div>
                      <div className={`px-2 py-1 text-xs rounded-full ${
                        transaction.status === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : transaction.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {transaction.status === 'completed' ? '완료' : transaction.status === 'pending' ? '진행중' : '실패'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
                      수량 (tCO2eq)
                    </label>
                    <input 
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2"
                      placeholder="거래할 톤 수를 입력하세요"
                      min="0"
                      step="0.01"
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
                    onClick={executeOrder}
                    disabled={!isConnected || !amount || isProcessing}
                    className={`w-full py-3 px-4 rounded-lg font-medium ${
                      isConnected && amount && !isProcessing
                        ? orderType === 'buy' 
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                        처리중...
                      </>
                    ) : !isConnected ? (
                      '지갑을 먼저 연결하세요' 
                    ) : !amount ? (
                      '수량을 입력하세요'
                    ) : (
                      `${orderType === 'buy' ? '매수' : '매도'} 주문`
                    )}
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
        )}

        {/* OrderBook Tab */}
        {activeTab === 'orderbook' && (
          <div className="space-y-6">
            <OrderBook
              creditId={selectedCredit?.id}
              creditName={selectedCredit?.name}
              currentPrice={selectedCredit?.price}
            />
          </div>
        )}

        {/* AI Prediction Tab */}
        {activeTab === 'prediction' && (
          <div className="space-y-6">
            <PricePrediction
              creditId={selectedCredit?.id}
              creditName={selectedCredit?.name}
              currentPrice={selectedCredit?.price}
            />
          </div>
        )}

        {/* Advanced Chart Tab */}
        {activeTab === 'chart' && (
          <div className="space-y-6">
            <AdvancedChart
              creditId={selectedCredit?.id}
              creditName={selectedCredit?.name}
              currentPrice={selectedCredit?.price}
            />
          </div>
        )}
      </div>
    </div>
  );
}