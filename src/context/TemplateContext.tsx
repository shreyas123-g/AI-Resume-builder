'use client';

import React, { createContext, useState, useContext, useEffect } from 'react';

export type TemplateType = 'classic' | 'modern' | 'minimal';

interface TemplateContextType {
  template: TemplateType;
  setTemplate: (template: TemplateType) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
}

const TemplateContext = createContext<TemplateContextType | undefined>(undefined);

const TEMPLATE_STORAGE_KEY = 'resumeBuilderTemplate';
const THEME_STORAGE_KEY = 'resumeBuilderTheme';

export function TemplateProvider({ children }: { children: React.ReactNode }) {
  const [template, setTemplateState] = useState<TemplateType>('classic');
  const [accentColor, setAccentColorState] = useState<string>('hsl(168, 60%, 40%)');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const stored = localStorage.getItem(TEMPLATE_STORAGE_KEY) as TemplateType | null;
      if (stored && ['classic', 'modern', 'minimal'].includes(stored)) {
        setTemplateState(stored);
      }
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (storedTheme) {
        setAccentColorState(storedTheme);
        try {
          document.documentElement.style.setProperty('--accent', storedTheme);
        } catch (e) {}
      }
    } catch (error) {
      console.error('Failed to load template/theme from localStorage:', error);
    }
    setIsInitialized(true);
  }, []);

  const setTemplate = (newTemplate: TemplateType) => {
    setTemplateState(newTemplate);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(TEMPLATE_STORAGE_KEY, newTemplate);
      } catch (error) {
        console.error('Failed to save template to localStorage:', error);
      }
    }
  };

  const setAccentColor = (color: string) => {
    setAccentColorState(color);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, color);
        document.documentElement.style.setProperty('--accent', color);
      } catch (error) {
        console.error('Failed to save accent color to localStorage:', error);
      }
    }
  };

  return (
    <TemplateContext.Provider value={{ template, setTemplate, accentColor, setAccentColor }}>
      {children}
    </TemplateContext.Provider>
  );
}

export function useTemplate() {
  const context = useContext(TemplateContext);
  if (context === undefined) {
    throw new Error('useTemplate must be used within a TemplateProvider');
  }
  return context;
}
