'use client';

import React, { useState } from 'react';
import { BuildArtifact } from '@/lib/buildContext';

interface BuildPanelProps {
  stepNumber: number;
  stepName: string;
  artifact?: BuildArtifact;
  isStepCompleted: boolean;
  onArtifactSave: (code: string) => void;
}

export function BuildPanel({
  stepNumber,
  stepName,
  artifact,
  isStepCompleted,
  onArtifactSave,
}: BuildPanelProps) {
  const [lovableCode, setLovableCode] = useState(artifact?.lovableCode || '');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(lovableCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveArtifact = () => {
    if (lovableCode.trim()) {
      onArtifactSave(lovableCode);
    }
  };

  return (
    <div className="w-full h-full bg-slate-50 border-l border-slate-200 p-6 flex flex-col overflow-y-auto">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Build Panel</h3>
      
      {/* Textarea */}
      <div className="mb-4 flex-1 flex flex-col">
        <label className="text-xs font-semibold text-slate-700 mb-2 block">
          Copy This Into Lovable
        </label>
        <textarea
          value={lovableCode}
          onChange={(e) => setLovableCode(e.target.value)}
          placeholder="Paste or enter Lovable code here..."
          className="flex-1 w-full p-3 border border-slate-300 rounded-lg text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className={`w-full py-2 px-3 rounded-lg text-sm font-medium mb-3 transition-colors ${
          copied
            ? 'bg-green-500 text-white'
            : 'bg-slate-900 text-white hover:bg-slate-800'
        }`}
      >
        {copied ? '✓ Copied' : 'Copy'}
      </button>

      {/* Build in Lovable Button */}
      <a
        href="https://lovable.dev"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2 px-3 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors mb-4 text-center"
      >
        Build in Lovable
      </a>

      {/* Status Section */}
      <div className="border-t border-slate-200 pt-4">
        <label className="text-xs font-semibold text-slate-700 mb-2 block">
          Status
        </label>
        
        <div className="space-y-2 mb-4">
          <button
            onClick={() => onArtifactSave(lovableCode)}
            disabled={!lovableCode.trim()}
            className="w-full py-2 px-3 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ✓ It Worked
          </button>
          
          <button
            disabled
            className="w-full py-2 px-3 rounded-lg text-sm font-medium bg-red-200 text-red-800 cursor-not-allowed opacity-50"
          >
            ✗ Error
          </button>
          
          <button
            disabled
            className="w-full py-2 px-3 rounded-lg text-sm font-medium bg-slate-200 text-slate-600 cursor-not-allowed"
          >
            📸 Add Screenshot
          </button>
        </div>

        {/* Status Badge */}
        {isStepCompleted && (
          <div className="bg-green-100 text-green-800 text-xs p-2 rounded-lg text-center font-medium">
            Step Completed ✓
          </div>
        )}
        {!isStepCompleted && artifact && (
          <div className="bg-blue-100 text-blue-800 text-xs p-2 rounded-lg text-center font-medium">
            Artifact Recorded
          </div>
        )}
        {!isStepCompleted && !artifact && (
          <div className="bg-yellow-100 text-yellow-800 text-xs p-2 rounded-lg text-center font-medium">
            Waiting for artifact...
          </div>
        )}
      </div>
    </div>
  );
}
