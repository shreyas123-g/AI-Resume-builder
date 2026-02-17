'use client';

import React, { useState } from 'react';
import { PremiumLayout } from '@/components/PremiumLayout';
import { useBuildProgress } from '@/hooks/useBuildProgress';
import { useRouter } from 'next/navigation';

export default function ProblemPage() {
  const { completeStep, isStepUnlocked } = useBuildProgress();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if this step is unlocked (first step is always unlocked)
  React.useEffect(() => {
    if (!isStepUnlocked(1)) {
      router.push('/rb/proof');
    }
  }, [isStepUnlocked, router]);

  const handleArtifactSave = async (code: string) => {
    setIsSubmitting(true);
    try {
      // Simulate save delay
      await new Promise(resolve => setTimeout(resolve, 500));
      completeStep('problem');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PremiumLayout
      stepNumber={1}
      stepName="problem"
      stepTitle="Problem Statement"
      onArtifactSave={handleArtifactSave}
    >
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">01 — Problem</h3>
          <p className="text-slate-700 leading-relaxed">
            Define the problem statement for the AI Resume Builder project.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2">Instructions</h4>
          <ul className="list-disc list-inside space-y-2 text-sm text-blue-800">
            <li>Define the core problem being addressed</li>
            <li>Identify the pain points for users</li>
            <li>Explain the impact of solving this problem</li>
            <li>Build your solution in Lovable</li>
            <li>Copy the code into the Build Panel and submit</li>
          </ul>
        </div>

        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-3">Workspace</h4>
          <p className="text-slate-600 text-sm mb-4">
            This is where you'll see project details and guidance for this step.
          </p>
          <button className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors">
            View Full Brief
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h4 className="font-semibold text-amber-900 mb-2">⚠️ Important</h4>
          <p className="text-sm text-amber-800">
            You must submit an artifact before proceeding to the next step.
          </p>
        </div>
      </div>
    </PremiumLayout>
  );
}
