import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'rectangular' | 'circular';
}

const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  width,
  height,
  variant = 'text'
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'circular':
        return 'rounded-full';
      case 'rectangular':
        return 'rounded-md';
      case 'text':
        return 'rounded';
      default:
        return 'rounded';
    }
  };

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 ${getVariantClasses()} ${className}`}
      style={style}
      aria-label="로딩 중"
      role="status"
    >
      <span className="sr-only">로딩 중...</span>
    </div>
  );
};

// 프리셋 스켈레톤 컴포넌트들
export const CardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
    <Skeleton height={20} width="60%" />
    <Skeleton height={16} width="100%" />
    <Skeleton height={16} width="80%" />
    <div className="flex space-x-2 mt-4">
      <Skeleton height={36} width={80} variant="rectangular" />
      <Skeleton height={36} width={80} variant="rectangular" />
    </div>
  </div>
);

export const TableRowSkeleton: React.FC = () => (
  <tr className="border-b">
    <td className="py-4 px-4">
      <div className="flex items-center space-x-3">
        <Skeleton variant="circular" width={12} height={12} />
        <Skeleton width={120} height={16} />
      </div>
    </td>
    <td className="py-4 px-4">
      <Skeleton width={80} height={16} />
    </td>
    <td className="py-4 px-4">
      <Skeleton width={60} height={16} />
    </td>
    <td className="py-4 px-4">
      <Skeleton width={50} height={16} />
    </td>
    <td className="py-4 px-4">
      <Skeleton width={70} height={16} />
    </td>
    <td className="py-4 px-4">
      <Skeleton width={80} height={16} />
    </td>
    <td className="py-4 px-4 text-center">
      <Skeleton width={60} height={32} variant="rectangular" />
    </td>
  </tr>
);

export const DashboardSkeleton: React.FC = () => (
  <div className="space-y-6">
    {/* 헤더 스켈레톤 */}
    <div className="flex justify-between items-center">
      <Skeleton width={200} height={32} />
      <div className="flex space-x-2">
        <Skeleton width={100} height={36} variant="rectangular" />
        <Skeleton width={100} height={36} variant="rectangular" />
      </div>
    </div>

    {/* 통계 카드 스켈레톤 */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <CardSkeleton key={i} />
      ))}
    </div>

    {/* 차트 스켈레톤 */}
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <Skeleton width={150} height={24} className="mb-4" />
      <Skeleton width="100%" height={300} variant="rectangular" />
    </div>
  </div>
);

export default Skeleton;