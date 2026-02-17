'use client';

export default function ProofPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-light text-slate-900 mb-2">Proof of Completion</h1>
        <p className="text-slate-600 mb-8">
          Upload artifacts and evidence of your AI Resume Builder project here.
        </p>

        <div className="bg-white rounded-lg border border-slate-200 p-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-xl font-light text-slate-900 mb-2">Proof Placeholder</h2>
            <p className="text-slate-600">
              This is a placeholder for project artifacts and proof of completion.
            </p>
            <p className="text-slate-500 text-sm mt-4">
              Features coming soon: artifact uploads, GitHub links, deployment proof, etc.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
