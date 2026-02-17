'use client';

import { useTemplate, TemplateType } from '@/context/TemplateContext';

export function TemplateTabs() {
  const { template, setTemplate } = useTemplate();

  const templates: { id: TemplateType; label: string; description: string }[] = [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Traditional, timeless design',
    },
    {
      id: 'modern',
      label: 'Modern',
      description: 'Clean, contemporary layout',
    },
    {
      id: 'minimal',
      label: 'Minimal',
      description: 'Ultra-clean, minimal spacing',
    },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {templates.map(t => (
        <button
          key={t.id}
          onClick={() => setTemplate(t.id)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            template === t.id
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          title={t.description}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
