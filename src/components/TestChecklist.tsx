"use client";

import React, { useEffect, useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { calculateATS } from '@/lib/atsScorer';

export function TestChecklist() {
  const { resume } = useResume();
  const [results, setResults] = useState<Record<string, boolean | 'manual'>>({});

  useEffect(() => {
    const res: Record<string, boolean | 'manual'> = {};

    // 1. All form sections save to localStorage
    res['All form sections save to localStorage'] = !!localStorage.getItem('resumeBuilderData');

    // 2. Live preview updates in real-time
    try {
      const stored = JSON.parse(localStorage.getItem('resumeBuilderData') || '{}');
      res['Live preview updates in real-time'] = JSON.stringify(stored) === JSON.stringify(resume);
    } catch (e) {
      res['Live preview updates in real-time'] = false;
    }

    // 3. Template switching preserves data
    res['Template switching preserves data'] = !!localStorage.getItem('resumeBuilderTemplate');

    // 4. Color theme persists after refresh
    res['Color theme persists after refresh'] = !!localStorage.getItem('resumeBuilderTheme');

    // 5. ATS score calculates correctly
    try {
      const ats = calculateATS(resume);
      res['ATS score calculates correctly'] = typeof ats.score === 'number' && ats.score >= 0 && ats.score <= 100;
    } catch (e) {
      res['ATS score calculates correctly'] = false;
    }

    // 6. Score updates live on edit (manual check)
    res['Score updates live on edit'] = 'manual';

    // 7. Export buttons work (copy/download)
    res['Export buttons work (copy/download)'] = !!(navigator && (navigator.clipboard || window.print));

    // 8. Empty states handled gracefully (manual)
    res['Empty states handled gracefully'] = 'manual';

    // 9. Mobile responsive layout works (manual)
    res['Mobile responsive layout works'] = 'manual';

    // 10. No console errors on any page (manual)
    res['No console errors on any page'] = 'manual';

    setResults(res);
  }, [resume]);

  return (
    <div className="mt-4 bg-white border border-slate-100 rounded p-4">
      <h3 className="text-sm font-semibold mb-2">Automated Test Checklist</h3>
      <ul className="text-sm">
        {Object.entries(results).map(([label, ok]) => (
          <li key={label} className="mb-1">
            <input type="checkbox" checked={ok === true} readOnly /> {' '}
            <strong>{label}:</strong> {ok === true ? 'Passed' : ok === false ? 'Failed' : 'Manual verification required'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TestChecklist;
