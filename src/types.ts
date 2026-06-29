export interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
  customLabel?: string;
  customUrl?: string;
}

export interface Profile {
  id?: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  bio: string;
  avatarUrl: string; // Base64 or URL
  customBgUrl?: string; // Optional Base64 or link for the entire card background
  customBgUrlFront?: string; // Custom background image for the front of the card
  customBgUrlBack?: string; // Custom background image for the back of the card
  socials: SocialLinks;
  
  // New fields for ID cards
  cardType?: 'visiting' | 'student' | 'employee';
  // Student ID fields
  studentClass?: string;
  studentSection?: string;
  studentRollNo?: string;
  studentBloodGroup?: string;
  studentEmergencyContact?: string;
  // Employee ID fields
  employeeId?: string;
  employeeBloodGroup?: string;
  employeeEmergencyContact?: string;
  employeeDepartment?: string;
}

export type IndustryType =
  | 'Technology'
  | 'Creative & Design'
  | 'Medical & Health'
  | 'Real Estate'
  | 'Finance & Consulting'
  | 'Art & Photography'
  | 'Education & Science'
  | 'Law & Legal'
  | 'Culinary & Dining'
  | 'Music & Media';

export type CardStyleType =
  | 'Ultra Minimal'
  | 'Cyberpunk Neon'
  | 'Classic Gold'
  | 'Glassmorphism'
  | 'Neumorphic Soft'
  | 'Carbon Tech'
  | 'Eco Botanical'
  | 'Retro Grid'
  | 'Vibrant Pop'
  | 'Midnight Shadow';

export type CardLayoutType =
  | 'Standard Column'
  | 'Centered Accent'
  | 'Split Row'
  | 'Landscape Badge'
  | 'Compact Minimal';

export type CanvasPatternType =
  | 'Solid Clean'
  | 'Mesh Gradient'
  | 'Tech Grid'
  | 'Radial Glow'
  | 'Dotted Texture';

export interface CardTemplateConfig {
  templateId: number; // 1 to 10000
  industry: IndustryType;
  style: CardStyleType;
  layout: CardLayoutType;
  pattern: CanvasPatternType;
  colorPalette: {
    name: string;
    primary: string; // Gradient start or background
    secondary: string; // Accent color
    cardBg: string; // Card body background class
    textPrimary: string; // Text main code
    textSecondary: string; // Sub-text main code
    border: string; // Border color / style
    glow: string; // Shadow glow effect
  };
  typography: {
    fontClass: string;
    titleFontClass: string;
  };
}

export interface QrStyleConfig {
  markerShape: 'squares' | 'rounded' | 'dots';
  dataShape: 'squares' | 'rounded' | 'dots';
  color: string; // hex colour code
  bgColor: string; // hex colour code or 'transparent';
  logoType?: 'none' | 'avatar' | 'brand' | 'image';
  customLogoUrl?: string; // Custom logo URL or base64 image
}

