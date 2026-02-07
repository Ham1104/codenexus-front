import type { User, RegisterData } from '../types';

// Usuario mock para desarrollo
const MOCK_USER: User = {
  id: 'mock-user-123',
  email: 'juan.perez@example.com',
  name: 'Juan Pérez',
  firstName: 'Juan',
  lastName: 'Pérez',
  linkedinUrl: 'https://www.linkedin.com/in/juan-perez',
  tags: ['React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning'],
  preferences: ['Technology', 'Learning', 'Networking'],
  role: 'developer',
  level: 'senior',
  linkedinData: {
    headline: 'Senior Full Stack Developer | React & Node.js Expert',
    summary: 'Desarrollador con más de 5 años de experiencia en desarrollo web y aplicaciones móviles.',
    experience: [
      {
        title: 'Senior Full Stack Developer',
        company: 'Tech Company',
        duration: '2020 - Presente'
      },
      {
        title: 'Full Stack Developer',
        company: 'Startup Inc',
        duration: '2018 - 2020'
      }
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    education: [
      {
        school: 'Universidad Tecnológica',
        degree: 'Ingeniería en Sistemas',
        field: 'Computer Science'
      }
    ]
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Mock matches para desarrollo
const MOCK_MATCHES = [
  {
    user: {
      id: 'match-1',
      firstName: 'María',
      lastName: 'González',
      email: 'maria.gonzalez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/maria-gonzalez',
      tags: ['React', 'TypeScript', 'Vue.js', 'JavaScript'],
      role: 'developer' as const,
      level: 'mid' as const,
      linkedinData: {
        headline: 'Frontend Developer | React & Vue.js',
        summary: 'Desarrolladora frontend apasionada por crear interfaces increíbles.',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 85,
    commonTags: ['React', 'TypeScript'],
  },
  {
    user: {
      id: 'match-2',
      email: 'carlos.rodriguez@example.com',
      name: 'Carlos Rodríguez',
      firstName: 'Carlos',
      lastName: 'Rodríguez',
      linkedinUrl: 'https://www.linkedin.com/in/carlos-rodriguez',
      tags: ['Node.js', 'Python', 'Docker', 'Kubernetes'],
      preferences: ['Technology', 'Engineering'],
      role: 'developer' as const,
      level: 'senior' as const,
      linkedinData: {
        headline: 'Backend Developer | Node.js & Python',
        summary: 'Especialista en arquitectura de sistemas escalables.',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 60,
    commonTags: ['Node.js', 'Python'],
  },
  {
    user: {
      id: 'match-3',
      email: 'ana.martinez@example.com',
      name: 'Ana Martínez',
      firstName: 'Ana',
      lastName: 'Martínez',
      linkedinUrl: 'https://www.linkedin.com/in/ana-martinez',
      tags: ['React', 'TypeScript', 'GraphQL', 'Next.js'],
      preferences: ['Technology', 'Business'],
      role: 'developer' as const,
      level: 'mid' as const,
      linkedinData: {
        headline: 'Full Stack Developer | React & Next.js',
        summary: 'Desarrolladora full stack con experiencia en aplicaciones modernas.',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 75,
    commonTags: ['React', 'TypeScript'],
  },
];

export const mockAuthService = {
  // Simular login directo sin OTP
  loginMock: (): { user: User; token: string } => {
    const token = 'mock-token-' + Date.now();
    localStorage.setItem('auth_token', token);
    localStorage.setItem('mock_user', JSON.stringify(MOCK_USER));
    return { user: MOCK_USER, token };
  },

  // Obtener usuario mock
  getMockUser: (): User | null => {
    const stored = localStorage.getItem('mock_user');
    if (stored) {
      return JSON.parse(stored);
    }
    return MOCK_USER;
  },

  // Simular registro mock
  registerMock: (data: RegisterData): { user: User; token: string } => {
    const newUser: User = {
      ...MOCK_USER,
      ...data,
      id: 'mock-user-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const token = 'mock-token-' + Date.now();
    localStorage.setItem('auth_token', token);
    localStorage.setItem('mock_user', JSON.stringify(newUser));
    return { user: newUser, token };
  },

  // Obtener matches mock
  getMockMatches: (userId: string) => {
    return MOCK_MATCHES;
  },

  // Verificar si estamos en modo mock
  isMockMode: (): boolean => {
    return import.meta.env.VITE_MOCK_MODE === 'true' || 
           localStorage.getItem('mock_mode') === 'true' ||
           !import.meta.env.VITE_API_BASE_URL;
  },
};
