'use client';

import { useResume } from '@/context/ResumeContext';

export function SummaryForm() {
  const { resume, updateSummary } = useResume();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Professional Summary</h3>
      
      <textarea
        value={resume.summary}
        onChange={(e) => updateSummary(e.target.value)}
        placeholder="Write a brief summary of your professional background and goals..."
        rows={4}
        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
      />
    </div>
  );
}
