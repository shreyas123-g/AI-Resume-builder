'use client';

import { useResume, Experience } from '@/context/ResumeContext';
import { BulletGuidanceDisplay } from '@/components/BulletGuidanceDisplay';
import { useState } from 'react';

export function ExperienceForm() {
  const { resume, addExperience, updateExperience, deleteExperience } = useResume();
  const [expanded, setExpanded] = useState<string | null>(null);

  const [newExperience, setNewExperience] = useState<Experience>({
    id: '',
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: '',
  });

  const handleAddExperience = () => {
    const experience: Experience = {
      ...newExperience,
      id: Date.now().toString(),
    };
    addExperience(experience);
    setNewExperience({
      id: '',
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    });
  };

  const handleUpdateExperience = (id: string, field: string, value: string) => {
    const experience = resume.experience.find(e => e.id === id);
    if (experience) {
      updateExperience(id, {
        ...experience,
        [field]: value,
      });
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Experience</h3>

      {resume.experience.map(experience => (
        <div key={experience.id} className="border border-slate-200 rounded-lg p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="font-medium text-slate-900">{experience.position || 'Position'}</div>
              <div className="text-sm text-slate-600">{experience.company}</div>
              <div className="text-xs text-slate-500">{experience.startDate} - {experience.endDate}</div>
            </div>
            <button
              onClick={() => deleteExperience(experience.id)}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </div>

          {expanded === experience.id && (
            <div className="space-y-3 pt-3 border-t border-slate-200">
              <input
                type="text"
                value={experience.company}
                onChange={(e) => handleUpdateExperience(experience.id, 'company', e.target.value)}
                placeholder="Company"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
              />
              <input
                type="text"
                value={experience.position}
                onChange={(e) => handleUpdateExperience(experience.id, 'position', e.target.value)}
                placeholder="Job Title"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={experience.startDate}
                  onChange={(e) => handleUpdateExperience(experience.id, 'startDate', e.target.value)}
                  placeholder="Start Date"
                  className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
                <input
                  type="text"
                  value={experience.endDate}
                  onChange={(e) => handleUpdateExperience(experience.id, 'endDate', e.target.value)}
                  placeholder="End Date"
                  className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
              </div>
              <textarea
                value={experience.description}
                onChange={(e) => handleUpdateExperience(experience.id, 'description', e.target.value)}
                placeholder="Job description and achievements..."
                rows={3}
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
              />
              {experience.description && (
                <BulletGuidanceDisplay text={experience.description} />
              )}
              <button
                onClick={() => setExpanded(null)}
                className="text-sm text-slate-600 hover:text-slate-900"
              >
                Done
              </button>
            </div>
          )}

          {expanded !== experience.id && (
            <button
              onClick={() => setExpanded(experience.id)}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Edit
            </button>
          )}
        </div>
      ))}

      <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
        <h4 className="font-medium text-slate-900 mb-3">Add Experience</h4>
        <div className="space-y-3">
          <input
            type="text"
            value={newExperience.company}
            onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
            placeholder="Company"
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
          <input
            type="text"
            value={newExperience.position}
            onChange={(e) => setNewExperience({ ...newExperience, position: e.target.value })}
            placeholder="Job Title"
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={newExperience.startDate}
              onChange={(e) => setNewExperience({ ...newExperience, startDate: e.target.value })}
              placeholder="Start Date"
              className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
            <input
              type="text"
              value={newExperience.endDate}
              onChange={(e) => setNewExperience({ ...newExperience, endDate: e.target.value })}
              placeholder="End Date"
              className="px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>
          <textarea
            value={newExperience.description}
            onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
            placeholder="Job description and achievements..."
            rows={3}
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
          <button
            onClick={handleAddExperience}
            disabled={!newExperience.company || !newExperience.position}
            className="w-full py-2 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
          >
            Add Experience
          </button>
        </div>
      </div>
    </div>
  );
}
