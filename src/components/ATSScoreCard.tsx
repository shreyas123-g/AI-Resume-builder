'use client';

import { useResume } from '@/context/ResumeContext';
import { calculateATSScore, generateSuggestions } from '@/lib/atsScoring';
import { useMemo } from 'react';

export function ATSScoreCard() {
  const { resume } = useResume();

  const { atsScore, suggestions } = useMemo(() => {
    const score = calculateATSScore(resume);
    const sugg = generateSuggestions(resume, score);
    return { atsScore: score, suggestions: sugg };
  }, [resume]);

  // Color based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-blue-500';
    if (score >= 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      {/* Score Display */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">ATS Readiness Score</h3>

        <div className="flex items-end gap-6">
          {/* Large Score Number */}
          <div className="flex-1">
            <div className="flex items-baseline gap-2 mb-3">
              <div className={`text-4xl font-light ${getScoreColor(atsScore.score)}`}>
                {atsScore.score}
              </div>
              <div className="text-slate-600 text-sm font-medium">/100</div>
            </div>

            {/* Score Bar */}
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getScoreBarColor(atsScore.score)}`}
                style={{ width: `${atsScore.score}%` }}
              />
            </div>
          </div>

          {/* Score Rating */}
          <div className="text-right">
            <div className={`text-sm font-semibold ${getScoreColor(atsScore.score)}`}>
              {atsScore.score >= 80 && 'Excellent'}
              {atsScore.score >= 60 && atsScore.score < 80 && 'Good'}
              {atsScore.score >= 40 && atsScore.score < 60 && 'Fair'}
              {atsScore.score < 40 && 'Needs Work'}
            </div>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="border-t border-slate-200 pt-6">
          <h4 className="text-sm font-semibold text-slate-900 mb-3">Suggestions</h4>
          <div className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div className="flex-shrink-0 mt-0.5">
                  {suggestion.priority === 'high' && (
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                  )}
                  {suggestion.priority === 'medium' && (
                    <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  )}
                  {suggestion.priority === 'low' && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  )}
                </div>
                <p className="text-sm text-slate-700">{suggestion.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No suggestions */}
      {suggestions.length === 0 && (
        <div className="border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-600">✓ Your resume looks great! Keep it up.</p>
        </div>
      )}
    </div>
  );
}
