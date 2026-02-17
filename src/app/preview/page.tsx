'use client';

import { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { ResumePreview } from '@/components/ResumePreview';
import { TemplateTabs } from '@/components/TemplateTabs';
import { ExportWarning } from '@/components/ExportWarning';
import { validateResume } from '@/lib/validation';
import { copyResumeToClipboard } from '@/lib/exportResume';
import Link from 'next/link';

export default function PreviewPage() {
  const { resume } = useResume();
  const [showWarnings, setShowWarnings] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handlePrint = () => {
    const validation = validateResume(resume);
    if (validation.warnings.length > 0) {
      setShowWarnings(true);
      return;
    }
    window.print();
  };

  const handleCopyText = async () => {
    const validation = validateResume(resume);
    if (validation.warnings.length > 0) {
      setShowWarnings(true);
      return;
    }
    
    const success = await copyResumeToClipboard(resume);
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleWarningDismiss = () => {
    setShowWarnings(false);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-light text-slate-900 mb-2">Resume Preview</h1>
          <p className="text-slate-600 mb-6">
            Clean, minimal, professional. Black and white typography focused on your content.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Link
              href="/builder"
              className="px-4 py-2 text-slate-900 hover:text-slate-600 transition-colors text-sm font-medium"
            >
              ← Back to Builder
            </Link>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors text-sm no-print"
            >
              Print / Save as PDF
            </button>
            <button
              onClick={handleCopyText}
              className={`px-4 py-2 font-medium rounded-lg text-sm transition-colors no-print ${
                copySuccess
                  ? 'bg-green-50 text-green-900 border border-green-200'
                  : 'bg-slate-100 text-slate-900 border border-slate-300 hover:bg-slate-200'
              }`}
            >
              {copySuccess ? '✓ Copied to Clipboard' : 'Copy as Text'}
            </button>
          </div>
        </div>

        {/* Template Selector */}
        <div className="mb-8">
          <TemplateTabs />
        </div>

        {/* Preview */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8">
          <ResumePreview />
        </div>

        {/* Print Instructions */}
        <div className="mt-8 p-4 bg-slate-100 rounded-lg border border-slate-200 no-print">
          <p className="text-sm text-slate-700">
            💡 <strong>Export Tips:</strong> Use <strong>Print / Save as PDF</strong> to save as PDF, or <strong>Copy as Text</strong> to copy plain text to clipboard.
          </p>
        </div>

        {/* Export Warning Modal */}
        {showWarnings && (
          <ExportWarning
            warnings={validateResume(resume).warnings}
            onDismiss={handleWarningDismiss}
          />
        )}
      </div>
    </div>
  );
}
