
import React from 'react';

export const BuildingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4" />
    <path d="M10 10h4" />
    <path d="M10 14h4" />
    <path d="M10 18h4" />
  </svg>
);

export const PlantIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 20h10" />
    <path d="M12 20V4" />
    <path d="M12 4c-1.5 0-3 1-3 3v1" />
    <path d="M12 4c1.5 0 3 1 3 3v1" />
    <path d="M12 11c-1.5 0-3 1-3 3v1" />
    <path d="M12 11c1.5 0 3 1 3 3v1" />
  </svg>
);

export const AnimalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.5 20.5 2 12l8.5-8.5" />
    <path d="m22 12-8.5 8.5" />
    <path d="M12 22V2" />
  </svg>
);

export const PotIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 6h12" />
    <path d="M18.8 6c-2.2-3.1-4.8-5-7.8-5-2.8 0-5.3 1.8-7.5 4.6" />
    <path d="m17 12-5 5-5-5" />
    <path d="M17 19v-2c0-1.7-1.3-3-3-3H9.9c-1.7 0-3 1.3-3 3v2" />
    <path d="M21 15h-2.1" />
    <path d="M5.1 15H3" />
  </svg>
);
