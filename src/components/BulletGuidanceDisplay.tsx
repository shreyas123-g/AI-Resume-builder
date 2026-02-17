'use client';

import { getBulletGuidance } from '@/lib/bulletGuidance';

interface BulletGuidanceDisplayProps {
  text: string;
}

export function BulletGuidanceDisplay({ text }: BulletGuidanceDisplayProps) {
  const guidance = getBulletGuidance(text);

  if (!guidance.verbSuggestion && !guidance.metricSuggestion) {
    return null;
  }

  return (
    <div className="mt-2 space-y-1">
      {guidance.verbSuggestion && (
        <div className="flex gap-2 text-xs text-amber-700 p-2 bg-amber-50 rounded border border-amber-200">
          <span className="flex-shrink-0">💡</span>
          <span>{guidance.verbSuggestion}</span>
        </div>
      )}
      {guidance.metricSuggestion && (
        <div className="flex gap-2 text-xs text-blue-700 p-2 bg-blue-50 rounded border border-blue-200">
          <span className="flex-shrink-0">📊</span>
          <span>{guidance.metricSuggestion}</span>
        </div>
      )}
    </div>
  );
}
