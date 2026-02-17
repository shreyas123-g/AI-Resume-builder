'use client';

interface ExportWarningProps {
  warnings: string[];
  onDismiss: () => void;
}

export function ExportWarning({ warnings, onDismiss }: ExportWarningProps) {
  if (warnings.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg border border-slate-300 p-6 max-w-md shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Resume Completeness</h2>
        <p className="text-sm text-slate-700 mb-4">Your resume may look incomplete:</p>

        <ul className="space-y-2 mb-6">
          {warnings.map((warning, idx) => (
            <li key={idx} className="text-sm text-slate-700 flex items-start">
              <span className="mr-2">•</span>
              <span>{warning}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-slate-600 mb-6">
          You can continue with export, or go back to the builder to add more information.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onDismiss}
            className="flex-1 px-4 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors text-sm"
          >
            Continue Export
          </button>
          <button
            onClick={onDismiss}
            className="flex-1 px-4 py-2 border border-slate-300 text-slate-900 font-medium rounded-lg hover:bg-slate-50 transition-colors text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
