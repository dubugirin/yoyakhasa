// Fix: Add missing import for React.
import React from 'react';

export interface Topic {
  id: string;
  title: string;
  text: string;
  icon: React.ComponentType<{ className?: string }>;
  mainSentences: number[];
}