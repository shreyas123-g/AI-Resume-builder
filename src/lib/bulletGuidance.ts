// Action verbs commonly used in resumes
const ACTION_VERBS = [
  'built',
  'developed',
  'designed',
  'implemented',
  'led',
  'improved',
  'created',
  'optimized',
  'automated',
  'managed',
  'increased',
  'reduced',
  'achieved',
  'launched',
  'deployed',
  'architected',
  'engineered',
  'accelerated',
  'consolidated',
  'customized',
  'delivered',
  'directed',
  'drove',
  'established',
  'expanded',
  'facilitated',
  'founded',
  'generated',
  'guided',
  'impacted',
  'initiated',
  'introduced',
  'issued',
  'orchestrated',
  'performed',
  'planned',
  'promoted',
  'proof',
  'produced',
  'provided',
  'refined',
  'regenerated',
  'revamped',
  'reversed',
  'revitalized',
  'scaled',
  'sharpened',
  'spearheaded',
  'streamlined',
  'strengthened',
  'structured',
  'supervised',
  'supported',
  'transformed',
  'transitioned',
  'tripled',
  'troubleshot',
  'uncovered',
  'unified',
  'upgraded',
];

/**
 * Check if bullet starts with an action verb
 */
export function startsWithActionVerb(text: string): boolean {
  if (!text.trim()) return false;
  
  const firstWord = text.trim().split(/\s+/)[0].toLowerCase();
  return ACTION_VERBS.includes(firstWord);
}

/**
 * Check if text contains numeric indicators
 * Looks for: percentages (%), numbers followed by 'x' (2x, 10x), 'k' (100k), or standalone numbers in context
 */
export function hasNumericIndicator(text: string): boolean {
  if (!text.trim()) return false;
  
  // Patterns for metrics: %, numbers with k/m/b suffix, standalone numbers in meaningful context
  const metricsPattern = /(\d+%|\d+\s*x|\d+k|\d+m|\d+b|\d+\s+|\b\d{2,}\b)/i;
  return metricsPattern.test(text);
}

/**
 * Get guidance suggestions for a bullet point
 */
export interface BulletGuidance {
  verbSuggestion?: string;
  metricSuggestion?: string;
}

export function getBulletGuidance(text: string): BulletGuidance {
  const guidance: BulletGuidance = {};
  
  if (!startsWithActionVerb(text)) {
    guidance.verbSuggestion = 'Start with a strong action verb.';
  }
  
  if (!hasNumericIndicator(text)) {
    guidance.metricSuggestion = 'Add measurable impact (numbers, %, achievements).';
  }
  
  return guidance;
}
