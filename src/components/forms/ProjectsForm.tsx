'use client';

import { useResume, Project } from '@/context/ResumeContext';
import { BulletGuidanceDisplay } from '@/components/BulletGuidanceDisplay';
import { useState } from 'react';

const MAX_DESCRIPTION_LENGTH = 200;

export function ProjectsForm() {
  const { resume, addProject, updateProject, deleteProject } = useResume();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [techStackInput, setTechStackInput] = useState<Record<string, string>>({});

  const [newProject, setNewProject] = useState<Project>({
    id: '',
    name: '',
    description: '',
    techStack: [],
    liveUrl: '',
    githubUrl: '',
  });
  const [newTechStackInput, setNewTechStackInput] = useState('');

  const handleAddProject = () => {
    if (!newProject.name.trim()) return;
    const project: Project = {
      ...newProject,
      id: Date.now().toString(),
    };
    addProject(project);
    setNewProject({
      id: '',
      name: '',
      description: '',
      techStack: [],
      liveUrl: '',
      githubUrl: '',
    });
    setNewTechStackInput('');
  };

  const handleUpdateProject = (id: string, field: string, value: string | string[]) => {
    const project = resume.projects.find(p => p.id === id);
    if (project) {
      updateProject(id, {
        ...project,
        [field]: value,
      });
    }
  };

  const handleAddTechStack = (projectId: string, tech: string) => {
    if (!tech.trim()) return;
    const project = resume.projects.find(p => p.id === projectId);
    if (project && !project.techStack.includes(tech)) {
      const newTechStack = [...project.techStack, tech];
      handleUpdateProject(projectId, 'techStack', newTechStack);
      setTechStackInput(prev => ({
        ...prev,
        [projectId]: '',
      }));
    }
  };

  const handleRemoveTechStack = (projectId: string, tech: string) => {
    const project = resume.projects.find(p => p.id === projectId);
    if (project) {
      const newTechStack = project.techStack.filter(t => t !== tech);
      handleUpdateProject(projectId, 'techStack', newTechStack);
    }
  };

  const handleAddNewTechStack = (tech: string) => {
    if (!tech.trim()) return;
    if (!newProject.techStack.includes(tech)) {
      setNewProject(prev => ({
        ...prev,
        techStack: [...prev.techStack, tech],
      }));
      setNewTechStackInput('');
    }
  };

  const handleRemoveNewTechStack = (tech: string) => {
    setNewProject(prev => ({
      ...prev,
      techStack: prev.techStack.filter(t => t !== tech),
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, callback: (tech: string) => void, input: string) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      callback(input);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-900">Projects</h3>
        <span className="text-sm text-slate-600">{resume.projects.length} project{resume.projects.length !== 1 ? 's' : ''}</span>
      </div>

      {resume.projects.map(project => (
        <div key={project.id} className="border border-slate-200 rounded-lg overflow-hidden">
          <div
                role="button"
                tabIndex={0}
                onClick={() => setExpanded(expanded === project.id ? null : project.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setExpanded(expanded === project.id ? null : project.id);
                  }
                }}
                className="w-full flex justify-between items-start p-4 hover:bg-slate-50 transition-colors"
              >
            <div className="text-left">
              <div className="font-medium text-slate-900">{project.name || 'Untitled Project'}</div>
              {(() => {
                const techStack = project.techStack || [];
                return techStack.length > 0 ? (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {techStack.slice(0, 3).map(tech => (
                      <span key={tech} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                    {techStack.length > 3 && (
                      <span className="text-xs text-slate-600">+{techStack.length - 3}</span>
                    )}
                  </div>
                ) : null;
              })()}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">{expanded === project.id ? '▼' : '▶'}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProject(project.id);
                }}
                className="text-sm text-red-600 hover:text-red-700 whitespace-nowrap"
              >
                Delete
              </button>
            </div>
          </div>

          {expanded === project.id && (
            <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Project Title</label>
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => handleUpdateProject(project.id, 'name', e.target.value)}
                  placeholder="Project title"
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description <span className="text-xs text-slate-500">({project.description.length}/{MAX_DESCRIPTION_LENGTH})</span>
                </label>
                <textarea
                  value={project.description}
                  onChange={(e) => {
                    if (e.target.value.length <= MAX_DESCRIPTION_LENGTH) {
                      handleUpdateProject(project.id, 'description', e.target.value);
                    }
                  }}
                  placeholder="Project description..."
                  maxLength={MAX_DESCRIPTION_LENGTH}
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
                {project.description && <BulletGuidanceDisplay text={project.description} />}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Tech Stack</label>
                <div className="flex flex-wrap gap-1 p-2 bg-white border border-slate-200 rounded mb-2 min-h-[32px]">
                  {(project.techStack || []).map(tech => (
                    <span key={tech} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-900 text-white text-xs rounded">
                      {tech}
                      <button
                        onClick={() => handleRemoveTechStack(project.id, tech)}
                        className="text-slate-300 hover:text-white"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  value={techStackInput[project.id] || ''}
                  onChange={(e) =>
                    setTechStackInput(prev => ({
                      ...prev,
                      [project.id]: e.target.value,
                    }))
                  }
                  onKeyPress={(e) => handleKeyPress(e, () => handleAddTechStack(project.id, techStackInput[project.id] || ''), techStackInput[project.id] || '')}
                  placeholder="Add tech (press Enter)"
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Live URL (Optional)</label>
                <input
                  type="url"
                  value={project.liveUrl}
                  onChange={(e) => handleUpdateProject(project.id, 'liveUrl', e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">GitHub URL (Optional)</label>
                <input
                  type="url"
                  value={project.githubUrl}
                  onChange={(e) => handleUpdateProject(project.id, 'githubUrl', e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
                />
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
        <h4 className="font-medium text-slate-900 mb-3">➕ Add Project</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project Title</label>
            <input
              type="text"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              placeholder="Project title"
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description <span className="text-xs text-slate-500">({newProject.description.length}/{MAX_DESCRIPTION_LENGTH})</span>
            </label>
            <textarea
              value={newProject.description}
              onChange={(e) => {
                if (e.target.value.length <= MAX_DESCRIPTION_LENGTH) {
                  setNewProject({ ...newProject, description: e.target.value });
                }
              }}
              placeholder="Project description..."
              maxLength={MAX_DESCRIPTION_LENGTH}
              rows={3}
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Tech Stack</label>
                <div className="flex flex-wrap gap-1 p-2 bg-white border border-slate-200 rounded mb-2 min-h-[32px]">
                  {newProject.techStack.map(tech => (
                    <span key={tech} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-900 text-white text-xs rounded">
                      {tech}
                      <button onClick={() => handleRemoveNewTechStack(tech)} className="text-slate-300 hover:text-white">
                        ×
                      </button>
                    </span>
                  ))}
                </div>
            <input
              type="text"
              value={newTechStackInput}
              onChange={(e) => setNewTechStackInput(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, handleAddNewTechStack, newTechStackInput)}
              placeholder="Add tech (press Enter)"
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Live URL (Optional)</label>
            <input
              type="url"
              value={newProject.liveUrl}
              onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
              placeholder="https://..."
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">GitHub URL (Optional)</label>
            <input
              type="url"
              value={newProject.githubUrl}
              onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
              placeholder="https://github.com/..."
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
            />
          </div>

          <button
            onClick={handleAddProject}
            disabled={!newProject.name.trim()}
            className="w-full py-2 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
          >
            Add Project
          </button>
        </div>
      </div>
    </div>
  );
}
