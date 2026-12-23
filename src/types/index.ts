export type MessengerType = 'whatsapp' | 'telegram' | 'vkontakte';

// Единый источник типов Contact и Testimonial — Zod-схемы в src/validators/schemas.ts
export type { Contact, Testimonial } from '@/validators/schemas';

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  priceFrom: number;
  priceUnit: string;
  features: string[];
  detailedDescription?: string;
  image?: string;
  gallery?: string[];
  benefits?: string[];
  serviceFaq?: { question: string; answer: string }[];
  metaTitle?: string;
  metaDescription?: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  duration: string;
  area: string | null;
  tags: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}
