'use client';

import { useResume, Education } from '@/context/ResumeContext';
import { useState } from 'react';

export function EducationForm() {
  const { resume, addEducation, updateEducation, deleteEducation } = useResume();
  const [expanded, setExpanded] = useState<string | null>(null);

  const [newEducation, setNewEducation] = useState<Education>({
    id: '',
    school: '',
    degree: '',
    field: '',
    startYear: '',
    endYear: '',
  });

  const handleAddEducation = () => {
    const education: Education = {
      ...newEducation,
      id: Date.now().toString(),
    };
    addEducation(education);
    setNewEducation({
      id: '',
      school: '',
      degree: '',
      field: '',
      startYear: '',
      endYear: '',
    });
  };

  const handleUpdateEducation = (id: string, field: string, value: string) => {
    const education = resume.education.find(e => e.id === id);
    if (education) {
      updateEducation(id, {
        ...education,
        [field]: value,
      });
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Education</h3>

      {resume.education.map(education => (
        <div key={education.id} className="border border-slate-200 rounded-lg p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="font-medium text-slate-900">{education.school || 'School Name'}</div>
              <div className="text-sm text-slate-600">
                {education.degree} {education.field && `in ${education.field}`}
              </div>
            </div>
            <button
              onClick={() => deleteEducation(education.id)}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </div>

          {expanded === education.id && (
            <div className="space-y-3 pt-3 border-t border-slate-200">
              <input
                type="text"
                value={education.school}
                onChange={(e) => handleUpdateEducation(education.id, 'school', e.target.value)}
                placeholder="School/University"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
              />
              <input
                type="text"
                value={education.degree}
                onChange={(e) => handleUpdateEducation(education.id, 'degree', e.target.value)}
                placeholder="Degree (e.g., Bachelor of Science)"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
              />
              <input
                type="text"
                value={education.field}
                onChange={(e) => handleUpdateEducation(education.id, 'field', e.target.value)}
                placeholder="Field of Study"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={education.startYear}
                  onChange={(e) => handleUpdateEducation(education.id, 'startYear', e.target.value)}
                  placeholder="Start Year"
                  className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
                <input
                  type="text"
                  value={education.endYear}
                  onChange={(e) => handleUpdateEducation(education.id, 'endYear', e.target.value)}
                  placeholder="End Year"
                  className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
              </div>
              <button
                onClick={() => setExpanded(null)}
                className="text-sm text-slate-600 hover:text-slate-900"
              >
                Done
              </button>
            </div>
          )}

          {expanded !== education.id && (
            <button
              onClick={() => setExpanded(education.id)}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Edit
            </button>
          )}
        </div>
      ))}

      <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
        <h4 className="font-medium text-slate-900 mb-3">Add Education</h4>
        <div className="space-y-3">
          <input
            type="text"
            value={newEducation.school}
            onChange={(e) => setNewEducation({ ...newEducation, school: e.target.value })}
            placeholder="School/University"
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
          <input
            type="text"
            value={newEducation.degree}
            onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
            placeholder="Degree"
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
          <input
            type="text"
            value={newEducation.field}
            onChange={(e) => setNewEducation({ ...newEducation, field: e.target.value })}
            placeholder="Field of Study"
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={newEducation.startYear}
              onChange={(e) => setNewEducation({ ...newEducation, startYear: e.target.value })}
              placeholder="Start Year"
              className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
            <input
              type="text"
              value={newEducation.endYear}
              onChange={(e) => setNewEducation({ ...newEducation, endYear: e.target.value })}
              placeholder="End Year"
              className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>
          <button
            onClick={handleAddEducation}
            disabled={!newEducation.school || !newEducation.degree}
            className="w-full py-2 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
          >
            Add Education
          </button>
        </div>
      </div>
    </div>
  );
}
