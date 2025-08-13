import React from 'react';

interface SkeletonProps {
  type: 'card' | 'text' | 'image' | 'title' | 'button';
  count?: number;
  className?: string;
}

const SkeletonLoader: React.FC<SkeletonProps> = ({ type, count = 1, className = '' }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden ${className}`}>
            <div className="h-64 bg-gray-300 dark:bg-gray-600"></div>
            <div className="p-4">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
            </div>
          </div>
        );
      case 'text':
        return (
          <div className={`h-4 bg-gray-200 dark:bg-gray-700 rounded ${className}`}></div>
        );
      case 'image':
        return (
          <div className={`bg-gray-200 dark:bg-gray-700 rounded ${className}`}></div>
        );
      case 'title':
        return (
          <div className={`h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 ${className}`}></div>
        );
      case 'button':
        return (
          <div className={`h-10 bg-gray-200 dark:bg-gray-700 rounded ${className}`}></div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <div key={index} className="animate-pulse">
            {renderSkeleton()}
          </div>
        ))}
    </>
  );
};

export default SkeletonLoader;