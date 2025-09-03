import type React from 'react';

export interface LocalizedString {
  en: string;
  bn: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: LocalizedString;
  description: LocalizedString;
}

export interface Testimonial {
  quote: LocalizedString;
  name: string;
  title: LocalizedString;
  avatarUrl: string;
}

export type ProductCategory = 'semi-pro' | 'home' | 'grinder' | 'accessory' | 'horeca';

export interface Product {
  id: number;
  name: LocalizedString;
  description: LocalizedString;
  imageUrl: string;
  price: number; // For internal rating logic, not display
  ratingLabel: LocalizedString;
  category: ProductCategory;
  categoryLabel: LocalizedString;
  specs?: { [key: string]: string };
}
