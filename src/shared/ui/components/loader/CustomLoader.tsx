import { cn } from '@/shared/lib/cn';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'spinner' | 'dots' | 'pulse';
  className?: string;
}

export function CustomLoader({ size = 'md', variant = 'spinner', className }: LoaderProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  if (variant === 'spinner') {
    return (
      <div
        className={cn(
          'animate-spin rounded-full border-2 border-gray-300 border-t-primary',
          sizeClasses[size],
          className
        )}
        role="status"
        aria-label="Загрузка"
      >
        <span className="sr-only">Загрузка...</span>
      </div>
    );
  }

  if (variant === 'dots') {
    const dotSize = {
      sm: 'w-1 h-1',
      md: 'w-2 h-2',
      lg: 'w-3 h-3',
    };

    return (
      <div className={cn('flex space-x-1', className)} role="status" aria-label="Загрузка">
        <div
          className={cn('bg-blue-600 rounded-full animate-bounce', dotSize[size])}
          style={{ animationDelay: '0ms' }}
        />
        <div
          className={cn('bg-blue-600 rounded-full animate-bounce', dotSize[size])}
          style={{ animationDelay: '150ms' }}
        />
        <div
          className={cn('bg-blue-600 rounded-full animate-bounce', dotSize[size])}
          style={{ animationDelay: '300ms' }}
        />
        <span className="sr-only">Загрузка...</span>
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div
        className={cn('bg-blue-600 rounded-full animate-pulse', sizeClasses[size], className)}
        role="status"
        aria-label="Загрузка"
      >
        <span className="sr-only">Загрузка...</span>
      </div>
    );
  }

  return null;
}
