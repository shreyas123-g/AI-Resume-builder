import { ResumeData } from '@/context/ResumeContext';

/**
 * Generates a clean plain-text version of the resume.
 * Suitable for copying to clipboard or pasting as plain text.
 */
export function generatePlainTextResume(resume: ResumeData): string {
  const lines: string[] = [];

  // Name
  if (resume.personalInfo.name) {
    lines.push(resume.personalInfo.name.toUpperCase());
    lines.push('');
  }

  // Contact Information
  const contactParts = [];
  if (resume.personalInfo.email) {
    contactParts.push(resume.personalInfo.email);
  }
  if (resume.personalInfo.phone) {
    contactParts.push(resume.personalInfo.phone);
  }
  if (resume.personalInfo.location) {
    contactParts.push(resume.personalInfo.location);
  }

  if (contactParts.length > 0) {
    lines.push(contactParts.join(' | '));
    lines.push('');
  }

  // Summary
  if (resume.summary && resume.summary.trim() !== '') {
    lines.push('SUMMARY');
    lines.push(resume.summary);
    lines.push('');
  }

  // Experience
  if (resume.experience && resume.experience.length > 0) {
    lines.push('EXPERIENCE');
    resume.experience.forEach((exp) => {
      if (exp.company) {
        lines.push(`${exp.position}${exp.company ? ' at ' + exp.company : ''}`);
        if (exp.startDate || exp.endDate) {
          const dateRange = `${exp.startDate || ''} ${exp.endDate ? '- ' + exp.endDate : ''}`.trim();
          if (dateRange) {
            lines.push(dateRange);
          }
        }
      }
      if (exp.description) {
        lines.push(exp.description);
      }
      lines.push('');
    });
  }

  // Education
  if (resume.education && resume.education.length > 0) {
    lines.push('EDUCATION');
    resume.education.forEach((edu) => {
      if (edu.school) {
        lines.push(edu.school);
      }
      if (edu.degree) {
        lines.push(edu.degree);
      }
      if (edu.field) {
        lines.push(`Field of Study: ${edu.field}`);
      }
      if (edu.endYear) {
        lines.push(`Graduation Year: ${edu.endYear}`);
      }
      lines.push('');
    });
  }

  // Projects
  if (resume.projects && resume.projects.length > 0) {
    lines.push('PROJECTS');
    resume.projects.forEach((proj) => {
      if (proj.name) {
        lines.push(proj.name);
      }
      if (proj.description) {
        lines.push(proj.description);
      }
      if (proj.techStack && proj.techStack.length > 0) {
        lines.push(`Tech Stack: ${proj.techStack.join(', ')}`);
      }
      if (proj.liveUrl) {
        lines.push(`Live URL: ${proj.liveUrl}`);
      }
      if (proj.githubUrl) {
        lines.push(`GitHub: ${proj.githubUrl}`);
      }
      lines.push('');
    });
  }

  // Skills
  if (resume.skills && resume.skills.length > 0) {
    lines.push('SKILLS');
    lines.push(resume.skills.join(', '));
    lines.push('');
  }

  // Links
  if (resume.links && (resume.links.github || resume.links.linkedin)) {
    lines.push('LINKS');
    if (resume.links.github) {
      lines.push(`GitHub: ${resume.links.github}`);
    }
    if (resume.links.linkedin) {
      lines.push(`LinkedIn: ${resume.links.linkedin}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

/**
 * Copies plain-text resume to clipboard.
 */
export async function copyResumeToClipboard(resume: ResumeData): Promise<boolean> {
  try {
    const plainText = generatePlainTextResume(resume);
    await navigator.clipboard.writeText(plainText);
    return true;
  } catch (error) {
    console.error('Failed to copy resume to clipboard:', error);
    return false;
  }
}
