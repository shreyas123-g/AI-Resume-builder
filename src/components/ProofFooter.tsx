'use client';

import React from 'react';
import { BUILD_STEPS } from '@/lib/buildContext';

interface ProofFooterProps {
  completedSteps: string[];
}

export function ProofFooter({ completedSteps }: ProofFooterProps) {
  const completedCount = completedSteps.length;
  const totalSteps = BUILD_STEPS.length;
  const progressPercent = (completedCount / totalSteps) * 100;

  return (
    <div className="h-16 bg-slate-900 border-t border-slate-700 px-8 flex items-center justify-between">
      <div className="flex-1">
        <div className="text-xs text-slate-400 mb-1">Progress</div>
        <div className="flex items-center gap-3">
          <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-sm font-medium text-slate-300">
            {completedCount} / {totalSteps} steps
          </span>
        </div>
      </div>

      {completedCount === totalSteps && (
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-green-400">All steps completed!</span>
        </div>
      )}
    </div>
  );
}
