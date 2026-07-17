'use client';

import React, { FC } from 'react';
import { LuCheckCheck, LuCopy } from 'react-icons/lu';

import { useCopyToClipboard } from '@/shared/hooks/useCopyToClipboard';
import { Button } from '@/shared/ui/shadcn/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/ui/shadcn/tooltip';

interface CopyCheckRefProps {
  targetRef: React.RefObject<HTMLDivElement> | null;
}

export const CopyCheckRef: FC<CopyCheckRefProps> = ({ targetRef }) => {
  const { copy, isSuccess } = useCopyToClipboard();

  const handleCopy = async () => {
    if (targetRef?.current) {
      await copy(targetRef.current.innerText);
    }
  };
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button className="hover:bg-transparent" variant="ghost" size="icon" onClick={handleCopy}>
          {isSuccess ? <LuCheckCheck className="h-4 w-4" /> : <LuCopy className="h-4 w-4" />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>Скопировать</TooltipContent>
    </Tooltip>
  );
};
