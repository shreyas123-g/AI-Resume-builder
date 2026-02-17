// Avoid importing the Resume type to prevent circular/typing issues.
export type ATSDetail = {
  key: string;
  satisfied: boolean;
  points: number;
  label: string;
};

export type ATSResult = {
  score: number;
  details: ATSDetail[];
  suggestions: { text: string; points: number }[];
};

const ACTION_VERBS = ['built','led','designed','improved','developed','launched','implemented','managed','created','optimized','reduced','increased'];

export function calculateATS(resume: any): ATSResult {
  const details: ATSDetail[] = [];

  const hasName = !!(resume.personalInfo?.name && resume.personalInfo.name.trim());
  details.push({ key: 'name', satisfied: hasName, points: 10, label: 'Name provided' });

  const hasEmail = !!(resume.personalInfo?.email && resume.personalInfo.email.trim());
  details.push({ key: 'email', satisfied: hasEmail, points: 10, label: 'Email provided' });

  const summary = (resume.summary || '').trim();
  const hasLongSummary = summary.length > 50;
  details.push({ key: 'summaryLength', satisfied: hasLongSummary, points: 10, label: 'Professional summary >50 chars' });

  const hasActionVerb = ACTION_VERBS.some(v => summary.toLowerCase().includes(v));
  details.push({ key: 'summaryAction', satisfied: hasActionVerb, points: 10, label: 'Summary contains action verbs' });

  const hasExperienceWithBullets = (resume.experience || []).some((exp: any) => {
    if (Array.isArray((exp as any).bullets) && (exp as any).bullets.length > 0) return true;
    if (exp.description && exp.description.split('\n').length > 1) return true;
    return false;
  });
  details.push({ key: 'experienceBullets', satisfied: hasExperienceWithBullets, points: 15, label: 'Experience entries with bullets' });

  const hasEducation = (resume.education || []).length > 0;
  details.push({ key: 'education', satisfied: hasEducation, points: 10, label: 'Education entry present' });

  const skillCount = (resume.skills || []).length;
  const hasEnoughSkills = skillCount >= 5;
  details.push({ key: 'skills', satisfied: hasEnoughSkills, points: 10, label: 'At least 5 skills' });

  const hasProject = (resume.projects || []).length > 0;
  details.push({ key: 'projects', satisfied: hasProject, points: 10, label: 'At least 1 project' });

  const hasPhone = !!(resume.personalInfo?.phone && resume.personalInfo.phone.trim());
  details.push({ key: 'phone', satisfied: hasPhone, points: 5, label: 'Phone provided' });

  const hasLinkedIn = !!(resume.links?.linkedin && resume.links.linkedin.trim());
  details.push({ key: 'linkedin', satisfied: hasLinkedIn, points: 5, label: 'LinkedIn provided' });

  const hasGitHub = !!(resume.links?.github && resume.links.github.trim());
  details.push({ key: 'github', satisfied: hasGitHub, points: 5, label: 'GitHub provided' });

  // Sum satisfied points
  const score = details.reduce((sum, d) => sum + (d.satisfied ? d.points : 0), 0);

  // Build suggestions for unsatisfied items
  const suggestions = details.filter(d => !d.satisfied).map(d => ({ text: `${d.label} (+${d.points} points)`, points: d.points }));

  // Cap score to 100
  const capped = Math.max(0, Math.min(100, score));

  return { score: capped, details, suggestions };
}

export default calculateATS;
