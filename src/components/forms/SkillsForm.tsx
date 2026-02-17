'use client';

import { useState } from 'react';
import { useResume } from '@/context/ResumeContext';

type SkillCategory = 'technical' | 'soft' | 'tools';

interface CategorizedSkills {
  technical: string[];
  soft: string[];
  tools: string[];
}

const SUGGESTED_SKILLS: CategorizedSkills = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  soft: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS'],
};

export function SkillsForm() {
  const { resume, updateSkills } = useResume();
  const [inputValues, setInputValues] = useState<Record<SkillCategory, string>>({
    technical: '',
    soft: '',
    tools: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  // Organize skills by category
  const categorizedSkills: CategorizedSkills = {
    technical: [],
    soft: [],
    tools: [],
  };

  // Simple categorization - you can enhance this with user-defined categories
  resume.skills.forEach(skill => {
    if (
      ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL', 'JavaScript', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS', 'Python', 'Java', 'Go', 'Rust'].includes(skill)
    ) {
      categorizedSkills.technical.push(skill);
    } else if (
      ['Team Leadership', 'Problem Solving', 'Communication', 'Mentoring', 'Project Management'].includes(skill)
    ) {
      categorizedSkills.soft.push(skill);
    } else {
      categorizedSkills.tools.push(skill);
    }
  });

  const handleAddSkill = (category: SkillCategory, skill: string) => {
    if (!skill.trim()) return;
    if (resume.skills.includes(skill)) return;

    const newSkills = [...resume.skills, skill];
    updateSkills(newSkills);
    setInputValues(prev => ({
      ...prev,
      [category]: '',
    }));
  };

  const handleRemoveSkill = (skill: string) => {
    const newSkills = resume.skills.filter(s => s !== skill);
    updateSkills(newSkills);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, category: SkillCategory) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill(category, inputValues[category]);
    }
  };

  const handleSuggestSkills = async () => {
    setIsLoading(true);
    // Simulate loading for 1 second
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newSkills = [
      ...resume.skills,
      ...SUGGESTED_SKILLS.technical,
      ...SUGGESTED_SKILLS.soft,
      ...SUGGESTED_SKILLS.tools,
    ].filter((skill, index, self) => self.indexOf(skill) === index);

    updateSkills(newSkills);
    setInputValues({ technical: '', soft: '', tools: '' });
    setIsLoading(false);
  };

  const categories: Array<{ key: SkillCategory; label: string }> = [
    { key: 'technical', label: 'Technical Skills' },
    { key: 'soft', label: 'Soft Skills' },
    { key: 'tools', label: 'Tools & Technologies' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Skills</h3>
        <button
          onClick={handleSuggestSkills}
          disabled={isLoading}
          className="px-3 py-1 text-sm bg-slate-100 text-slate-900 rounded hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? '✨ Loading...' : '✨ Suggest Skills'}
        </button>
      </div>

      {categories.map(({ key, label }) => (
        <div key={key} className="space-y-3">
          <h4 className="text-sm font-medium text-slate-700">
            {label} <span className="text-xs text-slate-500">({categorizedSkills[key].length})</span>
          </h4>

          <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200 min-h-[44px]">
            {categorizedSkills[key].map(skill => (
              <div
                key={skill}
                className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-white text-sm rounded-full whitespace-nowrap"
              >
                <span>{skill}</span>
                <button
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-slate-300 hover:text-white transition-colors"
                  aria-label={`Remove ${skill}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <input
            type="text"
            value={inputValues[key]}
            onChange={(e) =>
              setInputValues(prev => ({
                ...prev,
                [key]: e.target.value,
              }))
            }
            onKeyPress={(e) => handleKeyPress(e, key)}
            placeholder={`Add ${label.toLowerCase()}... (press Enter)`}
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
          />
        </div>
      ))}
    </div>
  );
}
