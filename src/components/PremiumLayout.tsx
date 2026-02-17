'use client';

import React, { useState, useEffect } from 'react';
import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { MainWorkspace } from './MainWorkspace';
import { BuildPanel } from './BuildPanel';
import { ProofFooter } from './ProofFooter';
import { useBuildProgress } from '@/hooks/useBuildProgress';
import { BUILD_STEPS } from '@/lib/buildContext';

interface PremiumLayoutProps {
  stepNumber: number;
  stepName: string;
  stepTitle: string;
  children: React.ReactNode;
  onArtifactSave: (code: string) => Promise<void>;
}

export function PremiumLayout({
  stepNumber,
  stepName,
  stepTitle,
  children,
  onArtifactSave,
}: PremiumLayoutProps) {
  const {
    artifacts,
    saveArtifact,
    getArtifact,
    completedSteps,
    isStepCompleted,
    isLoading,
  } = useBuildProgress();

  const [status, setStatus] = useState<'pending' | 'submitted' | 'completed'>('pending');
  const artifact = getArtifact(stepName);

  useEffect(() => {
    if (isStepCompleted(stepName)) {
      setStatus('completed');
    } else if (artifact) {
      setStatus('submitted');
    } else {
      setStatus('pending');
    }
  }, [artifact, stepName, isStepCompleted]);

  const handleArtifactSave = async (code: string) => {
    saveArtifact(stepName, {
      step: stepName,
      lovableCode: code,
      status: 'submitted',
      timestamp: new Date().toISOString(),
    });
    setStatus('submitted');
    await onArtifactSave(code);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-100">
      {/* Top Bar */}
      <TopBar
        projectName="AI Resume Builder"
        currentStep={stepNumber}
        totalSteps={BUILD_STEPS.length}
        status={status}
      />

      {/* Context Header */}
      <ContextHeader stepNumber={stepNumber} stepName={stepName} stepTitle={stepTitle} />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Main Workspace (70%) */}
        <div className="flex-1 min-w-0">
          <MainWorkspace stepNumber={stepNumber}>
            {children}
          </MainWorkspace>
        </div>

        {/* Secondary Build Panel (30%) */}
        <div className="w-[30%] min-w-0 border-l border-slate-200">
          <BuildPanel
            stepNumber={stepNumber}
            stepName={stepName}
            artifact={artifact}
            isStepCompleted={isStepCompleted(stepName)}
            onArtifactSave={handleArtifactSave}
          />
        </div>
      </div>

      {/* Proof Footer */}
      <ProofFooter completedSteps={completedSteps} />
    </div>
  );
}
