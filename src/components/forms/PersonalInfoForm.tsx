'use client';

import { useResume, PersonalInfo } from '@/context/ResumeContext';

export function PersonalInfoForm() {
  const { resume, updatePersonalInfo } = useResume();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({
      ...resume.personalInfo,
      [name]: value,
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Personal Information</h3>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          name="name"
          value={resume.personalInfo.name}
          onChange={handleChange}
          placeholder="John Doe"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={resume.personalInfo.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Phone
        </label>
        <input
          type="tel"
          name="phone"
          value={resume.personalInfo.phone}
          onChange={handleChange}
          placeholder="(555) 123-4567"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Location
        </label>
        <input
          type="text"
          name="location"
          value={resume.personalInfo.location}
          onChange={handleChange}
          placeholder="San Francisco, CA"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-900"
        />
      </div>
    </div>
  );
}
