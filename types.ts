import React from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface FaqItem {
  question: string;
  answer: string;
}