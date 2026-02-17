'use client';

import { useResume } from '@/context/ResumeContext';
import { PersonalInfoForm } from '@/components/forms/PersonalInfoForm';
import { SummaryForm } from '@/components/forms/SummaryForm';
import { EducationForm } from '@/components/forms/EducationForm';
import { ExperienceForm } from '@/components/forms/ExperienceForm';
import { ProjectsForm } from '@/components/forms/ProjectsForm';
import { SkillsForm } from '@/components/forms/SkillsForm';
import { LinksForm } from '@/components/forms/LinksForm';
import { ResumePreview } from '@/components/ResumePreview';
import { ATSScoreCard } from '@/components/ATSScoreCard';
import { TemplateTabs } from '@/components/TemplateTabs';
import { ImprovementsPanel } from '@/components/ImprovementsPanel';

export default function BuilderPage() {
  const { loadSampleData, clearData } = useResume();

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-light text-slate-900 mb-2">Resume Builder</h1>
            <p className="text-slate-600">Fill in your information on the left, see your resume preview on the right</p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={loadSampleData}
              className="px-4 py-2 border border-slate-300 text-slate-900 font-medium rounded-lg hover:bg-slate-100 transition-colors text-sm"
            >
              Load Sample Data
            </button>
            <button
              onClick={clearData}
              className="px-4 py-2 border border-slate-300 text-slate-600 font-medium rounded-lg hover:bg-slate-100 transition-colors text-sm"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Template Selector */}
        <div className="mb-8">
          <TemplateTabs />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-8">
          {/* Left Column - Forms */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <PersonalInfoForm />
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <SummaryForm />
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <EducationForm />
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <ExperienceForm />
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <ProjectsForm />
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <SkillsForm />
            </div>

            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <LinksForm />
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className="sticky top-24">
            <ATSScoreCard />
            <div className="mt-6">
              <ImprovementsPanel />
            </div>
            <div className="mt-6">
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
