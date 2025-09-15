import React, { useState, useMemo } from 'react';
import { Globe, Wallet } from 'lucide-react';
import { CarbonCredit } from '../../types';
import { Button } from '../ui';

interface OrderPanelProps {
  selectedCredit: CarbonCredit | null;
  isConnected: boolean;
  onExecuteOrder: (orderType: 'buy' | 'sell', amount: number) => Promise<void>;
  isProcessing: boolean;
}

const OrderPanel: React.FC<OrderPanelProps> = ({
  selectedCredit,
  isConnected,
  onExecuteOrder,
  isProcessing
}) => {
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');

  const calculatedValues = useMemo(() => {
    if (!selectedCredit || !amount || isNaN(Number(amount))) {
      return { total: 0, fee: 0 };
    }

    const total = Number(amount) * selectedCredit.price;
    const fee = total * 0.0025;
    return { total, fee };
  }, [selectedCredit, amount]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCredit || !amount || !isConnected || isProcessing) return;

    await onExecuteOrder(orderType, Number(amount));
    setAmount('');
  };

  const isValidAmount = amount && !isNaN(Number(amount)) && Number(amount) > 0;

  if (!selectedCredit) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">거래할 배출권을 선택하세요</h3>
        <div className="text-center text-gray-500 py-8">
          <Globe className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>거래할 탄소배출권을<br />선택해주세요</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">{selectedCredit.name}</h3>

      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">현재 가격</span>
            <span className="font-semibold">${selectedCredit.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">유형</span>
            <span>{selectedCredit.type}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex space-x-2" role="radiogroup" aria-label="주문 유형">
            <Button
              type="button"
              variant={orderType === 'buy' ? 'primary' : 'outline'}
              size="md"
              onClick={() => setOrderType('buy')}
              className="flex-1"
              aria-label="매수 선택"
            >
              매수
            </Button>
            <Button
              type="button"
              variant={orderType === 'sell' ? 'danger' : 'outline'}
              size="md"
              onClick={() => setOrderType('sell')}
              className="flex-1"
              aria-label="매도 선택"
            >
              매도
            </Button>
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              수량 (tCO2eq)
            </label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="거래할 톤 수를 입력하세요"
              min="0.01"
              step="0.01"
              required
              aria-describedby="amount-help"
            />
            <p id="amount-help" className="text-xs text-gray-500 mt-1">
              최소 주문량: 0.01 tCO2eq
            </p>
          </div>

          {isValidAmount && (
            <div className="bg-blue-50 p-4 rounded-lg" role="region" aria-label="주문 요약">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">총 금액</span>
                <span className="font-semibold">${calculatedValues.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">수수료 (0.25%)</span>
                <span>${calculatedValues.fee.toFixed(2)}</span>
              </div>
              <hr className="my-2 border-blue-200" />
              <div className="flex justify-between items-center font-semibold">
                <span>총 결제 금액</span>
                <span>${(calculatedValues.total + calculatedValues.fee).toFixed(2)}</span>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant={orderType === 'buy' ? 'primary' : 'danger'}
            size="lg"
            disabled={!isConnected || !isValidAmount || isProcessing}
            loading={isProcessing}
            className="w-full"
            aria-label={`${orderType === 'buy' ? '매수' : '매도'} 주문 실행`}
          >
            {!isConnected ? (
              <>
                <Wallet className="h-4 w-4 mr-2" />
                지갑을 먼저 연결하세요
              </>
            ) : !isValidAmount ? (
              '수량을 입력하세요'
            ) : (
              `${orderType === 'buy' ? '매수' : '매도'} 주문`
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default OrderPanel;