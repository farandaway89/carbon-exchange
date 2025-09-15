import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { CarbonCredit } from '../../types';
import { Button } from '../ui';

interface TradingCardProps {
  credit: CarbonCredit;
  onSelect: (credit: CarbonCredit) => void;
  isSelected?: boolean;
}

const TradingCard: React.FC<TradingCardProps> = ({ credit, onSelect, isSelected = false }) => {
  return (
    <tr className={`border-b hover:bg-gray-50 transition-colors ${isSelected ? 'bg-green-50' : ''}`}>
      <td className="py-4 px-4">
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full mr-2 ${credit.verified ? 'bg-green-500' : 'bg-gray-400'}`} />
          <div>
            <span className="font-medium">{credit.name}</span>
            {credit.description && (
              <p className="text-sm text-gray-500 mt-1">{credit.description}</p>
            )}
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-gray-600">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {credit.type}
        </span>
      </td>
      <td className="py-4 px-4 text-right font-medium">${credit.price.toFixed(2)}</td>
      <td className="py-4 px-4 text-right">
        <div className={`flex items-center justify-end ${credit.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {credit.change >= 0 ? (
            <TrendingUp className="h-4 w-4 mr-1" />
          ) : (
            <TrendingDown className="h-4 w-4 mr-1" />
          )}
          {Math.abs(credit.change).toFixed(1)}%
        </div>
      </td>
      <td className="py-4 px-4 text-right text-gray-600">
        {credit.volume.toLocaleString()}
      </td>
      <td className="py-4 px-4 text-gray-600">{credit.location}</td>
      <td className="py-4 px-4 text-center">
        <Button
          onClick={() => onSelect(credit)}
          variant={isSelected ? 'secondary' : 'primary'}
          size="sm"
          aria-label={`${credit.name} 선택하기`}
        >
          {isSelected ? '선택됨' : '선택'}
        </Button>
      </td>
    </tr>
  );
};

export default TradingCard;