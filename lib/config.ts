// Server-side environment configuration
// This file should only be used on the server side to keep sensitive data secure

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
}

export interface CompanyInfo {
  name: string;
  url: string;
  description: string;
}

export function getContactInfo(): ContactInfo {
  return {
    email: process.env.CONTACT_EMAIL || "contact@example.com",
    phone: process.env.CONTACT_PHONE || "+1 (555) 000-0000",
    location: process.env.CONTACT_LOCATION || "Available Worldwide",
  };
}

export function getSocialLinks(): SocialLinks {
  return {
    github: process.env.SOCIAL_GITHUB || "https://github.com",
    linkedin: process.env.SOCIAL_LINKEDIN || "https://linkedin.com",
    twitter: process.env.SOCIAL_TWITTER || "https://twitter.com",
  };
}

export function getCompanyInfo(): CompanyInfo {
  return {
    name: process.env.COMPANY_NAME || "Your Company",
    url: process.env.COMPANY_URL || "https://example.com",
    description: process.env.COMPANY_DESCRIPTION || "Your Company Description",
  };
}
