'use client';

import React, { createContext, useState, useContext, useEffect } from 'react';

const STORAGE_KEY = 'resumeBuilderData';

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Link {
  github: string;
  linkedin: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string[];
  links: Link;
}

interface ResumeContextType {
  resume: ResumeData;
  updatePersonalInfo: (info: PersonalInfo) => void;
  updateSummary: (summary: string) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Education) => void;
  deleteEducation: (id: string) => void;
  addExperience: (experience: Experience) => void;
  updateExperience: (id: string, experience: Experience) => void;
  deleteExperience: (id: string) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Project) => void;
  deleteProject: (id: string) => void;
  updateSkills: (skills: string[]) => void;
  updateLinks: (links: Link) => void;
  loadSampleData: () => void;
  clearData: () => void;
}

const defaultResume: ResumeData = {
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    location: '',
  },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: [],
  links: {
    github: '',
    linkedin: '',
  },
};

const sampleResume: ResumeData = {
  personalInfo: {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
  },
  summary:
    'Full-stack engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and mentoring junior developers.',
  education: [
    {
      id: '1',
      school: 'University of California',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startYear: '2015',
      endYear: '2019',
    },
  ],
  experience: [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Full-Stack Engineer',
      startDate: 'Jan 2021',
      endDate: 'Present',
      description:
        'Led development of microservices architecture. Improved system performance by 40%. Mentored team of 5 engineers.',
    },
    {
      id: '2',
      company: 'StartUp Inc',
      position: 'Full-Stack Engineer',
      startDate: 'Jun 2019',
      endDate: 'Dec 2020',
      description:
        'Built payment processing system. Designed database schemas. Implemented CI/CD pipelines.',
    },
  ],
  projects: [
    {
      id: '1',
      name: 'AI Resume Builder',
      description:
        'Web app for building and scoring resumes with AI. Built with Next.js and React.',
      techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://ai-resume-builder.com',
      githubUrl: 'https://github.com/example/ai-resume',
    },
  ],
  skills: [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'Tailwind CSS',
    'AWS',
  ],
  links: {
    github: 'https://github.com/sarahjohnson',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
  },
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

// Initialize from localStorage
const initializeResume = (): ResumeData => {
  if (typeof window === 'undefined') {
    return defaultResume;
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load resume from localStorage:', error);
  }
  return defaultResume;
};

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resume, setResume] = useState<ResumeData>(defaultResume);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = initializeResume();
    setResume(stored);
    setIsInitialized(true);
  }, []);

  // Save to localStorage whenever resume changes
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
      } catch (error) {
        console.error('Failed to save resume to localStorage:', error);
      }
    }
  }, [resume, isInitialized]);

  const updatePersonalInfo = (info: PersonalInfo) => {
    setResume(prev => ({
      ...prev,
      personalInfo: info,
    }));
  };

  const updateSummary = (summary: string) => {
    setResume(prev => ({
      ...prev,
      summary,
    }));
  };

  const addEducation = (education: Education) => {
    setResume(prev => ({
      ...prev,
      education: [...prev.education, education],
    }));
  };

  const updateEducation = (id: string, education: Education) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.map(e => (e.id === id ? education : e)),
    }));
  };

  const deleteEducation = (id: string) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.filter(e => e.id !== id),
    }));
  };

  const addExperience = (experience: Experience) => {
    setResume(prev => ({
      ...prev,
      experience: [...prev.experience, experience],
    }));
  };

  const updateExperience = (id: string, experience: Experience) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(e => (e.id === id ? experience : e)),
    }));
  };

  const deleteExperience = (id: string) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.filter(e => e.id !== id),
    }));
  };

  const addProject = (project: Project) => {
    setResume(prev => ({
      ...prev,
      projects: [...prev.projects, project],
    }));
  };

  const updateProject = (id: string, project: Project) => {
    setResume(prev => ({
      ...prev,
      projects: prev.projects.map(p => (p.id === id ? project : p)),
    }));
  };

  const deleteProject = (id: string) => {
    setResume(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id),
    }));
  };

  const updateSkills = (skills: string[]) => {
    setResume(prev => ({
      ...prev,
      skills,
    }));
  };

  const updateLinks = (links: Link) => {
    setResume(prev => ({
      ...prev,
      links,
    }));
  };

  const loadSampleData = () => {
    setResume(sampleResume);
  };

  const clearData = () => {
    setResume(defaultResume);
  };

  return (
    <ResumeContext.Provider
      value={{
        resume,
        updatePersonalInfo,
        updateSummary,
        addEducation,
        updateEducation,
        deleteEducation,
        addExperience,
        updateExperience,
        deleteExperience,
        addProject,
        updateProject,
        deleteProject,
        updateSkills,
        updateLinks,
        loadSampleData,
        clearData,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
