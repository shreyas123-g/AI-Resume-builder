import { ResumeData } from '@/context/ResumeContext';

export interface ATSScore {
  score: number;
  breakdown: {
    summary: number;
    projects: number;
    experience: number;
    skills: number;
    links: number;
    metrics: number;
    education: number;
  };
}

export interface Suggestion {
  text: string;
  priority: 'high' | 'medium' | 'low';
}

/**
 * Calculate ATS readiness score deterministically
 * 
 * Scoring breakdown:
 * +15 for summary (40-120 words)
 * +10 for 2+ projects
 * +10 for 1+ experience
 * +10 for 8+ skills
 * +10 for GitHub or LinkedIn
 * +15 for metrics in experience/projects (numbers, %, k, etc.)
 * +10 for complete education
 * 
 * Total: capped at 100
 */
export function calculateATSScore(resume: ResumeData): ATSScore {
  const breakdown = {
    summary: 0,
    projects: 0,
    experience: 0,
    skills: 0,
    links: 0,
    metrics: 0,
    education: 0,
  };

  // Check summary (15 points)
  if (resume.summary.trim()) {
    const wordCount = resume.summary.trim().split(/\s+/).length;
    if (wordCount >= 40 && wordCount <= 120) {
      breakdown.summary = 15;
    }
  }

  // Check projects (10 points for 2+)
  if (resume.projects.length >= 2) {
    breakdown.projects = 10;
  }

  // Check experience (10 points for 1+)
  if (resume.experience.length >= 1) {
    breakdown.experience = 10;
  }

  // Check skills (10 points for 8+)
  if (resume.skills.length >= 8) {
    breakdown.skills = 10;
  }

  // Check links (10 points for GitHub or LinkedIn)
  if (resume.links.github.trim() || resume.links.linkedin.trim()) {
    breakdown.links = 10;
  }

  // Check for metrics in experience or projects (15 points)
  const metricsPattern = /(\d+%|\d+x|(\d+[kmb]|[kmb])|improved|increased|reduced|achieved|gained)/gi;
  const hasMetrics =
    resume.experience.some(exp => metricsPattern.test(exp.description)) ||
    resume.projects.some(proj => metricsPattern.test(proj.description));
  
  if (hasMetrics) {
    breakdown.metrics = 15;
  }

  // Check education (10 points for complete education entry)
  if (
    resume.education.length > 0 &&
    resume.education.some(
      edu =>
        edu.school.trim() &&
        edu.degree.trim() &&
        edu.field.trim() &&
        edu.startYear.trim() &&
        edu.endYear.trim()
    )
  ) {
    breakdown.education = 10;
  }

  // Calculate total score (capped at 100)
  const totalScore = Math.min(
    100,
    Object.values(breakdown).reduce((sum, val) => sum + val, 0)
  );

  return {
    score: totalScore,
    breakdown,
  };
}

/**
 * Generate suggestions based on resume data
 * Returns up to 3 suggestions
 */
export function generateSuggestions(resume: ResumeData, atsScore: ATSScore): Suggestion[] {
  const suggestions: Suggestion[] = [];

  // Summary suggestion
  if (atsScore.breakdown.summary === 0) {
    if (!resume.summary.trim()) {
      suggestions.push({
        text: 'Write a professional summary (40–120 words) to set context.',
        priority: 'high',
      });
    } else {
      const wordCount = resume.summary.trim().split(/\s+/).length;
      if (wordCount < 40) {
        suggestions.push({
          text: 'Expand your summary to 40+ words for better impact.',
          priority: 'medium',
        });
      } else if (wordCount > 120) {
        suggestions.push({
          text: 'Trim your summary to 120 words or less for impact.',
          priority: 'medium',
        });
      }
    }
  }

  // Projects suggestion
  if (atsScore.breakdown.projects === 0) {
    suggestions.push({
      text: 'Add at least 2 projects to showcase your work.',
      priority: 'high',
    });
  }

  // Skills suggestion
  if (atsScore.breakdown.skills === 0) {
    suggestions.push({
      text: 'Add more skills (target 8+) to improve ATS ranking.',
      priority: 'medium',
    });
  }

  // Metrics suggestion
  if (atsScore.breakdown.metrics === 0) {
    suggestions.push({
      text: 'Add measurable impact in bullet points (%, numbers, achievements).',
      priority: 'medium',
    });
  }

  // Education suggestion
  if (atsScore.breakdown.education === 0 && resume.education.length > 0) {
    suggestions.push({
      text: 'Complete all education fields (school, degree, field, years).',
      priority: 'low',
    });
  }

  // Return top 3 suggestions (prioritized)
  return suggestions
    .sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    })
    .slice(0, 3);
}
