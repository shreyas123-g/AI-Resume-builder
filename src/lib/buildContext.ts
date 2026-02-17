// Build progress tracking types and constants
export const BUILD_STEPS = [
  { id: '01', name: 'problem', title: 'Problem' },
  { id: '02', name: 'market', title: 'Market' },
  { id: '03', name: 'architecture', title: 'Architecture' },
  { id: '04', name: 'hld', title: 'HLD' },
  { id: '05', name: 'lld', title: 'LLD' },
  { id: '06', name: 'build', title: 'Build' },
  { id: '07', name: 'test', title: 'Test' },
  { id: '08', name: 'ship', title: 'Ship' },
];

export const TOTAL_STEPS = BUILD_STEPS.length;

export interface BuildArtifact {
  step: string;
  lovableCode: string;
  status: 'pending' | 'submitted' | 'completed';
  screenshot?: string;
  timestamp?: string;
}

export interface ProofSubmission {
  lovableLink: string;
  githubLink: string;
  deployLink: string;
  submittedAt?: string;
}

export const getStepNumber = (stepName: string): number => {
  const step = BUILD_STEPS.find(s => s.name === stepName);
  return step ? parseInt(step.id) : 0;
};

export const isStepUnlocked = (stepName: string, completedSteps: string[]): boolean => {
  const stepNum = getStepNumber(stepName);
  if (stepNum === 1) return true; // First step always unlocked
  
  const previousStep = BUILD_STEPS[stepNum - 2]; // -2 because array is 0-indexed and we want previous step
  return previousStep ? completedSteps.includes(previousStep.name) : false;
};
