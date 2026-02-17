'use client';

import React from 'react';

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'pending' | 'submitted' | 'completed';
}

export function TopBar({ projectName, currentStep, totalSteps, status }: TopBarProps) {
  const statusColor = {
    pending: 'bg-yellow-100 text-yellow-800',
    submitted: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  }[status];

  const statusText = {
    pending: 'Pending',
    submitted: 'Submitted',
    completed: 'Completed',
  }[status];

  return (
    <div className="h-16 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 flex items-center px-8">
      <div className="flex-1">
        <h1 className="text-white font-semibold text-lg">{projectName}</h1>
      </div>
      
      <div className="flex-1 text-center">
        <h2 className="text-slate-300 font-medium">
          Project 3 — Step {currentStep} of {totalSteps}
        </h2>
      </div>
      
      <div className="flex-1 flex justify-end">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}>
          {statusText}
        </span>
      </div>
    </div>
  );
}
