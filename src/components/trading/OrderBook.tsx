'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface OrderBookEntry {
  price: number;
  quantity: number;
  total: number;
}

interface OrderBookProps {
  creditId?: string;
  creditName?: string;
  currentPrice?: number;
}

export default function OrderBook({ creditId, creditName, currentPrice = 25.50 }: OrderBookProps) {
  const [buyOrders, setBuyOrders] = useState<OrderBookEntry[]>([]);
  const [sellOrders, setSellOrders] = useState<OrderBookEntry[]>([]);
  const [lastTrades, setLastTrades] = useState<Array<{price: number, quantity: number, type: 'buy' | 'sell', time: Date}>>([]);

  // 실시간 호가 데이터 생성
  const generateOrderBook = () => {
    const generateOrders = (basePrice: number, isSell: boolean): OrderBookEntry[] => {
      const orders: OrderBookEntry[] = [];
      let total = 0;

      for (let i = 0; i < 10; i++) {
        const priceOffset = isSell ? (i + 1) * 0.1 : -(i + 1) * 0.1;
        const price = parseFloat((basePrice + priceOffset).toFixed(2));
        const quantity = Math.floor(Math.random() * 500) + 50;
        total += quantity;

        orders.push({ price, quantity, total });
      }

      return isSell ? orders : orders.reverse();
    };

    setBuyOrders(generateOrders(currentPrice, false));
    setSellOrders(generateOrders(currentPrice, true));

    // 최근 거래 내역 추가
    const newTrade = {
      price: currentPrice + (Math.random() - 0.5) * 0.2,
      quantity: Math.floor(Math.random() * 100) + 10,
      type: Math.random() > 0.5 ? 'buy' as const : 'sell' as const,
      time: new Date()
    };

    setLastTrades(prev => [newTrade, ...prev.slice(0, 19)]);
  };

  useEffect(() => {
    generateOrderBook();
    const interval = setInterval(generateOrderBook, 2000);
    return () => clearInterval(interval);
  }, [currentPrice]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">실시간 호가창</h3>
        {creditName && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">{creditName}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 호가 테이블 */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-center">매도/매수 호가</h4>

          {/* 매도 호가 */}
          <div>
            <div className="text-sm text-red-600 font-medium mb-2 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              매도 호가
            </div>
            <div className="space-y-1">
              {sellOrders.slice(0, 5).map((order, index) => (
                <div key={index} className="grid grid-cols-3 text-sm py-1 px-2 bg-red-50 rounded">
                  <div className="text-red-600 font-medium">${order.price}</div>
                  <div className="text-center">{order.quantity}</div>
                  <div className="text-right text-gray-600">{order.total}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 현재가 */}
          <div className="border-y-2 border-blue-200 py-2 text-center">
            <div className="text-lg font-bold text-blue-600">
              ${currentPrice.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">현재가</div>
          </div>

          {/* 매수 호가 */}
          <div>
            <div className="text-sm text-green-600 font-medium mb-2 flex items-center">
              <TrendingDown className="w-4 h-4 mr-1" />
              매수 호가
            </div>
            <div className="space-y-1">
              {buyOrders.slice(0, 5).map((order, index) => (
                <div key={index} className="grid grid-cols-3 text-sm py-1 px-2 bg-green-50 rounded">
                  <div className="text-green-600 font-medium">${order.price}</div>
                  <div className="text-center">{order.quantity}</div>
                  <div className="text-right text-gray-600">{order.total}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 text-xs text-gray-500 border-t pt-2">
            <div>가격</div>
            <div className="text-center">수량</div>
            <div className="text-right">누적</div>
          </div>
        </div>

        {/* 최근 거래 내역 */}
        <div>
          <h4 className="text-md font-medium mb-4 flex items-center">
            <Activity className="w-4 h-4 mr-2" />
            최근 거래 내역
          </h4>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {lastTrades.map((trade, index) => (
              <div key={index} className="flex justify-between items-center text-sm py-2 px-3 bg-gray-50 rounded">
                <div className="flex items-center space-x-3">
                  <span className={`font-medium ${trade.type === 'buy' ? 'text-green-600' : 'text-red-600'}`}>
                    ${trade.price.toFixed(2)}
                  </span>
                  <span className="text-gray-600">{trade.quantity}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {trade.time.toLocaleTimeString('ko-KR', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 호가 통계 */}
      <div className="mt-6 grid grid-cols-2 gap-4 pt-4 border-t">
        <div className="text-center">
          <div className="text-sm text-gray-600">총 매수 잔량</div>
          <div className="text-lg font-semibold text-green-600">
            {buyOrders.reduce((sum, order) => sum + order.quantity, 0).toLocaleString()}
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-600">총 매도 잔량</div>
          <div className="text-lg font-semibold text-red-600">
            {sellOrders.reduce((sum, order) => sum + order.quantity, 0).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}