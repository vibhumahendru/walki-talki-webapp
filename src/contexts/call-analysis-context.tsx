'use client';

import * as React from 'react';

export interface CallAnalysis {
  call_summary: string;
  call_sentiment: string;
  people_mentioned?: { name: string; summary: string }[];
  next_steps?: string[];
  reflection?: string;
  encouragement?: string[];
}

interface CallAnalysisContextValue {
  latestAnalysis: CallAnalysis | null;
  setLatestAnalysis: (analysis: CallAnalysis | null) => void;
}

const CallAnalysisContext = React.createContext<CallAnalysisContextValue | undefined>(undefined);

export function CallAnalysisProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [latestAnalysis, setLatestAnalysis] = React.useState<CallAnalysis | null>(null);

  const value = React.useMemo(() => ({ latestAnalysis, setLatestAnalysis }), [latestAnalysis]);

  return <CallAnalysisContext.Provider value={value}>{children}</CallAnalysisContext.Provider>;
}

export function useCallAnalysis(): CallAnalysisContextValue {
  const context = React.useContext(CallAnalysisContext);
  if (!context) {
    throw new Error('useCallAnalysis must be used within a CallAnalysisProvider');
  }
  return context;
}

