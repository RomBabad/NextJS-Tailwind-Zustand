'use client';

import React from 'react';

export const BaseLayoutWidget = ({ children }: { children: React.ReactNode }) => {
  return <div className="space-y-4 p-4 select-none">{children}</div>;
};
