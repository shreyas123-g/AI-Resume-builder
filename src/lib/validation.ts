import { ResumeData } from '@/context/ResumeContext';

export interface ValidationResult {
  isValid: boolean;
  warnings: string[];
}

/**
 * Validates resume completeness before export.
 * Returns warnings but does not block export.
 */
export function validateResume(resume: ResumeData): ValidationResult {
  const warnings: string[] = [];

  // Check for name
  if (!resume.personalInfo.name || resume.personalInfo.name.trim() === '') {
    warnings.push('Name is missing.');
  }

  // Check for at least one project or experience
  const hasExperience = resume.experience && resume.experience.length > 0;
  const hasProject = resume.projects && resume.projects.length > 0;

  if (!hasExperience && !hasProject) {
    warnings.push('At least one project or work experience is recommended.');
  }

  return {
    isValid: warnings.length === 0,
    warnings,
  };
}
