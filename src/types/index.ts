export type UserRole = 
  | 'developer'
  | 'volunteer'
  | 'tech_unit'
  | 'tech_event_company'
  | 'event_organizer';

export type DeveloperLevel = 
  | 'junior'
  | 'mid'
  | 'senior'
  | 'lead'
  | 'architect';

export interface User {
  id: string;
  email: string;
  name: string; // Según OAS, el backend retorna 'name' no firstName/lastName
  linkedinUrl?: string | null; // Opcional según OAS
  preferences?: string[]; // Según OAS, el backend retorna 'preferences' no 'tags'
  profile?: {
    bio?: string;
    company?: string;
    [key: string]: any; // JSON libre según OAS
  } | null;
  createdAt?: string;
  updatedAt?: string;
  // Campos adicionales para compatibilidad con el frontend
  firstName?: string; // Se puede derivar de 'name'
  lastName?: string; // Se puede derivar de 'name'
  tags?: string[]; // Alias de 'preferences'
  role?: UserRole; // No viene del backend según OAS, pero se puede guardar en profile
  level?: DeveloperLevel; // No viene del backend según OAS, pero se puede guardar en profile
  linkedinData?: LinkedInData;
}

export interface LinkedInData {
  headline?: string;
  summary?: string;
  experience?: Experience[];
  skills?: string[];
  education?: Education[];
}

export interface Experience {
  title: string;
  company: string;
  duration?: string;
}

export interface Education {
  school: string;
  degree?: string;
  field?: string;
}

export interface OTPRequest {
  email: string;
}

export interface OTPVerification {
  email: string;
  otp: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  linkedinUrl: string;
  tags: string[];
  role: UserRole;
  level?: DeveloperLevel;
}

export interface Match {
  user: User;
  matchScore: number;
  commonTags: string[];
}
