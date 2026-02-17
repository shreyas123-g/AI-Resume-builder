'use client';

import { useResume } from '@/context/ResumeContext';
import { getTopImprovements } from '@/lib/improvements';

export function ImprovementsPanel() {
  const { resume } = useResume();
  const improvements = getTopImprovements(resume);

  if (improvements.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 mt-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Top 3 Improvements</h3>
        <div className="text-center py-6">
          <p className="text-sm text-slate-600">✓ Your resume is well-optimized!</p>
          <p className="text-xs text-slate-500 mt-1">Keep refining and stay consistent with your messaging.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 mt-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Top 3 Improvements</h3>
      <div className="space-y-3">
        {improvements.map((improvement, index) => (
          <div
            key={index}
            className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
          >
            <div className="flex justify-between items-start gap-3 mb-1">
              <h4 className="font-medium text-slate-900 text-sm">{improvement.title}</h4>
              <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded whitespace-nowrap">
                {improvement.impact}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{improvement.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
