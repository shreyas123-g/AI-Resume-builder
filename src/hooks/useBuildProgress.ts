'use client';

import { useState, useEffect } from 'react';
import { BuildArtifact, ProofSubmission } from '@/lib/buildContext';

const STORAGE_KEY_ARTIFACTS = 'rb_artifacts';
const STORAGE_KEY_PROOF = 'rb_proof';
const STORAGE_KEY_COMPLETED = 'rb_completed_steps';

export function useBuildProgress() {
  const [artifacts, setArtifacts] = useState<Record<string, BuildArtifact>>({});
  const [proofSubmission, setProofSubmission] = useState<ProofSubmission>({
    lovableLink: '',
    githubLink: '',
    deployLink: '',
  });
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const savedArtifacts = localStorage.getItem(STORAGE_KEY_ARTIFACTS);
    const savedProof = localStorage.getItem(STORAGE_KEY_PROOF);
    const savedCompleted = localStorage.getItem(STORAGE_KEY_COMPLETED);

    if (savedArtifacts) setArtifacts(JSON.parse(savedArtifacts));
    if (savedProof) setProofSubmission(JSON.parse(savedProof));
    if (savedCompleted) setCompletedSteps(JSON.parse(savedCompleted));

    setIsLoading(false);
  }, []);

  // Save artifacts to localStorage
  const saveArtifact = (stepName: string, artifact: BuildArtifact) => {
    const updated = { ...artifacts, [stepName]: artifact };
    setArtifacts(updated);
    localStorage.setItem(STORAGE_KEY_ARTIFACTS, JSON.stringify(updated));
  };

  // Mark step as completed
  const completeStep = (stepName: string) => {
    const updated = [...completedSteps];
    if (!updated.includes(stepName)) {
      updated.push(stepName);
      setCompletedSteps(updated);
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(updated));
    }
  };

  // Check if step is completed
  const isStepCompleted = (stepName: string): boolean => {
    return completedSteps.includes(stepName);
  };

  // Check if step is unlocked
  const isStepUnlocked = (stepNum: number): boolean => {
    if (stepNum === 1) return true;
    const previousStepNum = stepNum - 1;
    const previousStepName = String(previousStepNum).padStart(2, '0');
    return completedSteps.some(step => step.endsWith(previousStepName));
  };

  // Save proof submission
  const saveProofSubmission = (submission: ProofSubmission) => {
    const withTimestamp = { ...submission, submittedAt: new Date().toISOString() };
    setProofSubmission(withTimestamp);
    localStorage.setItem(STORAGE_KEY_PROOF, JSON.stringify(withTimestamp));
  };

  // Get artifact for a step
  const getArtifact = (stepName: string): BuildArtifact | undefined => {
    return artifacts[stepName];
  };

  return {
    artifacts,
    saveArtifact,
    getArtifact,
    completedSteps,
    completeStep,
    isStepCompleted,
    isStepUnlocked,
    proofSubmission,
    saveProofSubmission,
    isLoading,
  };
}
