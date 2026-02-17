'use client';

import React from 'react';

interface MainWorkspaceProps {
  children: React.ReactNode;
  stepNumber: number;
}

export function MainWorkspace({ children, stepNumber }: MainWorkspaceProps) {
  return (
    <div className="flex-1 p-8 bg-white overflow-y-auto">
      <div className="max-w-4xl">
        {children}
      </div>
    </div>
  );
}
