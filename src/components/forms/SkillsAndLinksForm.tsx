'use client';

import { useResume } from '@/context/ResumeContext';

export function SkillsAndLinksForm() {
  const { resume, updateSkills, updateLinks } = useResume();

  const handleSkillsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const skillsText = e.target.value;
    const skillsArray = skillsText.split(',').map(s => s.trim()).filter(s => s);
    updateSkills(skillsArray);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Skills</h3>
        
        <textarea
          value={resume.skills.join(', ')}
          onChange={handleSkillsChange}
          placeholder="JavaScript, React, Node.js, TypeScript, PostgreSQL..."
          rows={3}
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
        />
        <p className="text-xs text-slate-600">Separate skills with commas</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Links</h3>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            GitHub
          </label>
          <input
            type="url"
            value={resume.links.github}
            onChange={(e) => updateLinks({ ...resume.links, github: e.target.value })}
            placeholder="https://github.com/..."
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            LinkedIn
          </label>
          <input
            type="url"
            value={resume.links.linkedin}
            onChange={(e) => updateLinks({ ...resume.links, linkedin: e.target.value })}
            placeholder="https://linkedin.com/in/..."
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
        </div>
      </div>
    </div>
  );
}
