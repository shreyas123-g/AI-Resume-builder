'use client';

import React, { useState } from 'react';
import { PremiumLayout } from '@/components/PremiumLayout';
import { useBuildProgress } from '@/hooks/useBuildProgress';
import { useRouter } from 'next/navigation';

export default function MarketPage() {
  const { completeStep, isStepUnlocked } = useBuildProgress();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    if (!isStepUnlocked(2)) {
      router.push('/rb/proof');
    }
  }, [isStepUnlocked, router]);

  const handleArtifactSave = async (code: string) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      completeStep('market');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PremiumLayout
      stepNumber={2}
      stepName="market"
      stepTitle="Market Research"
      onArtifactSave={handleArtifactSave}
    >
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">02 — Market</h3>
          <p className="text-slate-700 leading-relaxed">
            Conduct market research and identify your target audience.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2">Instructions</h4>
          <ul className="list-disc list-inside space-y-2 text-sm text-blue-800">
            <li>Research the target market and user demographics</li>
            <li>Identify key competitors in the space</li>
            <li>Analyze market opportunities and gaps</li>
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
