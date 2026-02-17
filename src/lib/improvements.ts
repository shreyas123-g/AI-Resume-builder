import { ResumeData } from '@/context/ResumeContext';

export interface Improvement {
  title: string;
  description: string;
  impact: string;
}

/**
 * Generate top 3 targeted improvements based on resume data
 */
export function getTopImprovements(resume: ResumeData): Improvement[] {
  const improvements: Improvement[] = [];

  // Check projects
  if (resume.projects.length < 2) {
    improvements.push({
      title: 'Add More Projects',
      description: `You have ${resume.projects.length} project${resume.projects.length !== 1 ? 's' : ''}. Add at least 2 to showcase diverse skills.`,
      impact: '+10 ATS points',
    });
  }

  // Check for metrics
  const hasMetrics =
    resume.experience.some(exp => /(\d+%|\d+\s*x|(\d+[kmb])|improved|increased|reduced)/i.test(exp.description)) ||
    resume.projects.some(proj => /(\d+%|\d+\s*x|(\d+[kmb])|improved|increased|reduced)/i.test(proj.description));

  if (!hasMetrics) {
    improvements.push({
      title: 'Add Measurable Impact',
      description: 'Include numbers, percentages, or concrete outcomes in your bullets to prove impact.',
      impact: '+15 ATS points',
    });
  }

  // Check summary
  if (resume.summary.trim()) {
    const wordCount = resume.summary.trim().split(/\s+/).length;
    if (wordCount < 40) {
      improvements.push({
        title: 'Expand Your Summary',
        description: `Your summary is ${wordCount} words. Expand it to 40–120 words for stronger positioning.`,
        impact: '+15 ATS points',
      });
    }
  } else {
    improvements.push({
      title: 'Write a Professional Summary',
      description: 'Add a 40–120 word summary that highlights your key strengths and career goals.',
      impact: '+15 ATS points',
    });
  }

  // Check skills
  if (resume.skills.length < 8) {
    improvements.push({
      title: 'Expand Your Skills',
      description: `You have ${resume.skills.length} skills. Target 8+ relevant technical and soft skills.`,
      impact: '+10 ATS points',
    });
  }

  // Check experience
  if (resume.experience.length === 0) {
    improvements.push({
      title: 'Add Work Experience',
      description: 'Include internships, freelance work, or relevant projects to demonstrate professional experience.',
      impact: '+10 ATS points',
    });
  }

  // Check links
  if (!resume.links.github && !resume.links.linkedin) {
    improvements.push({
      title: 'Add Professional Links',
      description: 'Add GitHub or LinkedIn profile to increase credibility and networking reach.',
      impact: '+10 ATS points',
    });
  }

  // Return top 3, prioritized
  return improvements.slice(0, 3);
}
