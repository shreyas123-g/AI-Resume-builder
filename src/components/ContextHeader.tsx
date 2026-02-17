'use client';

import React from 'react';
import { BUILD_STEPS } from '@/lib/buildContext';

interface ContextHeaderProps {
  stepNumber: number;
  stepName: string;
  stepTitle: string;
}

export function ContextHeader({ stepNumber, stepName, stepTitle }: ContextHeaderProps) {
  const step = BUILD_STEPS.find(s => s.id === String(stepNumber).padStart(2, '0'));
  
  return (
    <div className="h-20 bg-slate-50 border-b border-slate-200 px-8 flex items-center">
      <div>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Step {stepNumber} of {BUILD_STEPS.length}
        </div>
        <div className="text-2xl font-bold text-slate-900 mt-1">
          {stepTitle}
        </div>
        <div className="text-sm text-slate-600 mt-1">
          Route: /rb/{String(stepNumber).padStart(2, '0')}-{stepName}
        </div>
      </div>
    </div>
  );
}
