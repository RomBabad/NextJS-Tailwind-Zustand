import { FC } from 'react';

import { CustomLoader } from '@/shared/ui/components';

interface FullScreenLoaderProps {
  message?: string;
  variant?: 'spinner' | 'dots' | 'pulse';
}

export const FullScreenLoaderWidget: FC<FullScreenLoaderProps> = ({ message = 'Загрузка...', variant = 'spinner' }) => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="flex flex-col items-center space-y-4">
        <CustomLoader size="lg" variant={variant} />
        <p className="text-gray-600 font-medium">{message}</p>
      </div>
    </div>
  );
};
