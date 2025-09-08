import React from 'react';
import { motion } from 'framer-motion';

// Enterprise-grade loading states and progress indicators
export const SkeletonLoader: React.FC<{ lines?: number; className?: string }> = ({ 
  lines = 3, 
  className = '' 
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-gray-800 rounded animate-pulse"
          style={{
            width: `${Math.random() * 40 + 60}%`,
            animationDelay: `${i * 0.1}s`
          }}
        />
      ))}
    </div>
  );
};

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="bg-black border border-gray-800 rounded-lg p-4">
      <div className="aspect-square bg-gray-800 rounded-lg animate-pulse mb-4" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4" />
        <div className="h-3 bg-gray-800 rounded animate-pulse w-1/2" />
        <div className="h-5 bg-gray-800 rounded animate-pulse w-1/4 mt-3" />
      </div>
    </div>
  );
};

export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg'; message?: string }> = ({ 
  size = 'md', 
  message 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <motion.div
        className={`${sizeClasses[size]} border-2 border-white border-t-transparent rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      {message && (
        <p className="text-sm text-gray-400">{message}</p>
      )}
    </div>
  );
};

export const ProgressBar: React.FC<{ 
  progress: number; 
  label?: string;
  showPercentage?: boolean;
}> = ({ 
  progress, 
  label,
  showPercentage = true 
}) => {
  return (
    <div className="w-full space-y-1">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">{label}</span>
          {showPercentage && (
            <span className="text-white">{Math.round(progress)}%</span>
          )}
        </div>
      )}
      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-white rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export const LoadingOverlay: React.FC<{ 
  isLoading: boolean;
  message?: string;
  progress?: number;
}> = ({ 
  isLoading, 
  message,
  progress 
}) => {
  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
    >
      <div className="bg-gray-900 rounded-lg p-8 max-w-sm w-full mx-4">
        <LoadingSpinner size="lg" />
        {message && (
          <p className="text-center text-white mt-4">{message}</p>
        )}
        {progress !== undefined && (
          <div className="mt-4">
            <ProgressBar progress={progress} />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const DataFetchingState: React.FC<{
  isLoading: boolean;
  error?: Error | null;
  isEmpty?: boolean;
  onRetry?: () => void;
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
  emptyMessage?: string;
}> = ({
  isLoading,
  error,
  isEmpty,
  onRetry,
  children,
  loadingComponent,
  emptyMessage = 'No data available'
}) => {
  if (isLoading) {
    return <>{loadingComponent || <LoadingSpinner size="lg" message="Loading..." />}</>;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="text-red-500 text-center">
          <p className="text-lg font-semibold">Something went wrong</p>
          <p className="text-sm mt-1">{error.message || 'An unexpected error occurred'}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-400">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return <>{children}</>;
};

// Lazy loading wrapper with loading state
export const LazyLoadWrapper: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({ children, fallback }) => {
  return (
    <React.Suspense fallback={fallback || <LoadingSpinner size="md" />}>
      {children}
    </React.Suspense>
  );
};

// Optimistic UI update wrapper
export const OptimisticUpdate: React.FC<{
  isPending: boolean;
  children: React.ReactNode;
}> = ({ isPending, children }) => {
  return (
    <div className={isPending ? 'opacity-50 pointer-events-none' : ''}>
      {children}
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size="sm" />
        </div>
      )}
    </div>
  );
};