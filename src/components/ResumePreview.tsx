'use client';

import { useResume } from '@/context/ResumeContext';
import { useTemplate } from '@/context/TemplateContext';
import { calculateATS } from '@/lib/atsScorer';
import { useMemo } from 'react';

export function ResumePreview() {
  const { resume } = useResume();
  const { template, setTemplate, accentColor, setAccentColor } = useTemplate();

  const templates: { key: 'classic' | 'modern' | 'minimal'; label: string }[] = [
    { key: 'classic', label: 'Classic' },
    { key: 'modern', label: 'Modern' },
    { key: 'minimal', label: 'Minimal' },
  ];

  const colors: { name: string; value: string }[] = [
    { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
    { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
    { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
    { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
    { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' },
  ];

  // apply accent to root
  if (typeof window !== 'undefined' && accentColor) {
    try { document.documentElement.style.setProperty('--accent', accentColor); } catch (e) {}
  }

  const ats = useMemo(() => calculateATS(resume), [resume]);

  const atsLabel = ats.score <= 40 ? { text: 'Needs Work', color: '#ef4444' } : ats.score <= 70 ? { text: 'Getting There', color: '#f59e0b' } : { text: 'Strong Resume', color: '#10b981' };

  const renderResumeContent = () => {
    const Heading = ({ children }: { children: React.ReactNode }) => (
      <h2 className="text-sm font-semibold mb-3 uppercase tracking-wide" style={{ color: 'var(--accent)' }}>{children}</h2>
    );

    return (
      <div className="font-sans text-slate-900" style={{ lineHeight: template === 'minimal' ? '1.3' : template === 'modern' ? '1.5' : '1.6' }}>
        {(resume.personalInfo.name || resume.personalInfo.email || resume.personalInfo.phone || resume.personalInfo.location) && (
          <div className={`${template === 'classic' ? 'pb-6 border-b' : ''} ${template === 'minimal' ? 'mb-4' : 'mb-6'}`} style={{ borderColor: template === 'classic' ? 'var(--accent)' : undefined }}>
            <h1 className="text-3xl font-light mb-1" style={{ fontFamily: template === 'classic' ? 'Georgia, serif' : undefined }}>{resume.personalInfo.name || 'Your Name'}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
              {resume.personalInfo.phone && <span>{resume.personalInfo.phone}</span>}
              {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
            </div>
          </div>
        )}

        {resume.summary.trim() && (
          <div className={`resume-section ${template === 'minimal' ? 'mb-4' : 'mb-6'}`}>
            <p className="text-sm leading-relaxed text-slate-700">{resume.summary}</p>
          </div>
        )}

        {resume.experience.length > 0 && (
          <div className={`resume-section ${template === 'minimal' ? 'mb-4' : 'mb-6'}`}>
            <Heading>Experience</Heading>
            <div className="space-y-4">
              {resume.experience.map(exp => (
                <div key={exp.id} className="experience-item">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-slate-900">{exp.position}</p>
                      <p className="text-sm text-slate-600">{exp.company}</p>
                    </div>
                    <p className="text-xs text-slate-600">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  {exp.description && <p className="text-sm text-slate-700 mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {resume.education.length > 0 && (
          <div className={`resume-section ${template === 'minimal' ? 'mb-4' : 'mb-6'}`}>
            <Heading>Education</Heading>
            <div className="space-y-3">
              {resume.education.map(edu => (
                <div key={edu.id} className="education-item">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-slate-900">{edu.school}</p>
                      <p className="text-sm text-slate-600">{edu.degree} {edu.field && `in ${edu.field}`}</p>
                    </div>
                    <p className="text-xs text-slate-600">{edu.startYear} - {edu.endYear}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {resume.projects.length > 0 && (
          <div className={`resume-section ${template === 'minimal' ? 'mb-4' : 'mb-6'}`}>
            <Heading>Projects</Heading>
            <div className="space-y-3">
              {resume.projects.map(proj => (
                <div key={proj.id} className="project-item">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-medium text-slate-900">{proj.name}</p>
                    <div className="flex gap-2">
                      {proj.liveUrl && (<a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-600 hover:text-slate-900" title="Live URL">🔗</a>)}
                      {proj.githubUrl && (<a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-600 hover:text-slate-900" title="GitHub">💻</a>)}
                    </div>
                  </div>
                  {proj.description && <p className="text-sm text-slate-700 mb-1">{proj.description}</p>}
                  {(proj.techStack || []).length > 0 && (
                    <div className="flex flex-wrap gap-1">{(proj.techStack || []).map(tech => (<span key={tech} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded">{tech}</span>))}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {resume.skills.length > 0 && (
          <div className="resume-section">
            <Heading>Skills</Heading>
            <div className="space-y-2">
              {(() => {
                const technical: string[] = [];
                const soft: string[] = [];
                const tools: string[] = [];
                resume.skills.forEach(skill => {
                  if (['TypeScript','React','Node.js','PostgreSQL','GraphQL','JavaScript','Next.js','Tailwind CSS','HTML','CSS','Python','Java','Go','Rust'].includes(skill)) technical.push(skill);
                  else if (['Team Leadership','Problem Solving','Communication','Mentoring','Project Management'].includes(skill)) soft.push(skill);
                  else tools.push(skill);
                });
                return (<>
                  {technical.length>0 && (<div><p className="text-xs font-semibold text-slate-600 uppercase">Technical</p><p className="text-sm text-slate-700">{technical.join(' • ')}</p></div>)}
                  {soft.length>0 && (<div><p className="text-xs font-semibold text-slate-600 uppercase">Soft Skills</p><p className="text-sm text-slate-700">{soft.join(' • ')}</p></div>)}
                  {tools.length>0 && (<div><p className="text-xs font-semibold text-slate-600 uppercase">Tools</p><p className="text-sm text-slate-700">{tools.join(' • ')}</p></div>)}
                </>);
              })()}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm text-blue-900"><strong>ATS Score:</strong> {Math.round(ats.score)} / 100 - {atsLabel.text}</p>
      </div>

      <div className={`bg-white rounded-lg ${template==='classic'? 'border': template==='minimal'? '':'border'} border-slate-200 shadow-sm p-6`}>
        {template === 'modern' ? (
          <div className="grid grid-cols-[220px_1fr] gap-6">
            <aside className="p-4" style={{ backgroundColor: 'var(--accent)' }}>
              <div className="text-white">
                <h3 className="text-lg font-semibold">{resume.personalInfo.name}</h3>
                <div className="text-sm mt-2">
                  {resume.personalInfo.email && <div>{resume.personalInfo.email}</div>}
                  {resume.personalInfo.phone && <div>{resume.personalInfo.phone}</div>}
                  {resume.personalInfo.location && <div>{resume.personalInfo.location}</div>}
                </div>
                <div className="mt-4">
                  <h4 className="text-xs uppercase tracking-wide">Skills</h4>
                  <div className="mt-2 text-sm">{resume.skills.slice(0,10).join(', ')}</div>
                </div>
              </div>
            </aside>
            <main className="p-1">{renderResumeContent()}</main>
          </div>
        ) : (
          <div className={`${template==='classic' ? '' : ''}`}>{renderResumeContent()}</div>
        )}
      </div>

      {/* Improvement suggestions */}
      <div className="mt-4 bg-white border border-slate-100 rounded p-4">
        <h3 className="text-sm font-semibold mb-2">Improvement Suggestions</h3>
        {ats.suggestions.length === 0 ? (
          <div className="text-sm text-slate-600">Your resume looks great — no immediate suggestions.</div>
        ) : (
          <ul className="list-disc pl-5 text-sm text-slate-700">
            {ats.suggestions.map(s => (
              <li key={s.text}>{s.text}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
