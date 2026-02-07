import type { User, RegisterData } from '../types';

// Usuario mock para desarrollo
const MOCK_USER: User = {
  id: 'mock-user-123',
  email: 'juan.perez@example.com',
  name: 'Juan Pérez',
  firstName: 'Juan',
  lastName: 'Pérez',
  linkedinUrl: 'https://www.linkedin.com/in/juan-perez',
  preferences: ['Technology', 'Learning', 'Networking', 'Business', 'Mentorship'],
  tags: ['Technology', 'Learning', 'Networking', 'Business', 'Mentorship'],
  role: 'developer',
  level: 'senior',
  profile: {
    bio: 'Desarrollador con más de 5 años de experiencia en desarrollo web y aplicaciones móviles.',
    company: 'Tech Company',
    role: 'developer',
    level: 'senior',
  },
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

// Mock matches para desarrollo - Usuarios variados con diferentes roles y preferencias
const MOCK_MATCHES = [
  {
    user: {
      id: 'match-1',
      name: 'María González',
      firstName: 'María',
      lastName: 'González',
      email: 'maria.gonzalez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/maria-gonzalez',
      preferences: ['Technology', 'Design', 'Networking', 'Learning'],
      tags: ['Technology', 'Design', 'Networking', 'Learning'],
      role: 'developer' as const,
      level: 'mid' as const,
      profile: {
        bio: 'Desarrolladora frontend apasionada por crear interfaces increíbles y experiencias de usuario excepcionales.',
        company: 'DesignTech Solutions',
        role: 'developer',
        level: 'mid',
      },
      linkedinData: {
        headline: 'Frontend Developer | React & Vue.js Specialist',
        summary: 'Desarrolladora frontend con 4 años de experiencia en React, Vue.js y diseño de interfaces.',
        experience: [
          {
            title: 'Frontend Developer',
            company: 'DesignTech Solutions',
            duration: '2021 - Presente'
          }
        ],
        skills: ['React', 'Vue.js', 'TypeScript', 'CSS', 'UI/UX Design'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.92,
    commonTags: ['Technology', 'Networking', 'Learning'],
  },
  {
    user: {
      id: 'match-2',
      name: 'Carlos Rodríguez',
      firstName: 'Carlos',
      lastName: 'Rodríguez',
      email: 'carlos.rodriguez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/carlos-rodriguez',
      preferences: ['Technology', 'Engineering', 'Business', 'Mentorship'],
      tags: ['Technology', 'Engineering', 'Business', 'Mentorship'],
      role: 'developer' as const,
      level: 'senior' as const,
      profile: {
        bio: 'Especialista en arquitectura de sistemas escalables y mentor de desarrolladores.',
        company: 'CloudScale Inc',
        role: 'developer',
        level: 'senior',
      },
      linkedinData: {
        headline: 'Senior Backend Architect | Node.js & Python Expert',
        summary: 'Arquitecto de software con 8 años de experiencia en sistemas distribuidos y cloud computing.',
        experience: [
          {
            title: 'Senior Backend Architect',
            company: 'CloudScale Inc',
            duration: '2019 - Presente'
          },
          {
            title: 'Backend Developer',
            company: 'TechStart',
            duration: '2016 - 2019'
          }
        ],
        skills: ['Node.js', 'Python', 'Docker', 'Kubernetes', 'AWS', 'Microservices'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.88,
    commonTags: ['Technology', 'Business', 'Mentorship'],
  },
  {
    user: {
      id: 'match-3',
      name: 'Ana Martínez',
      firstName: 'Ana',
      lastName: 'Martínez',
      email: 'ana.martinez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/ana-martinez',
      preferences: ['Technology', 'Business', 'Entrepreneurship', 'Networking'],
      tags: ['Technology', 'Business', 'Entrepreneurship', 'Networking'],
      role: 'developer' as const,
      level: 'mid' as const,
      profile: {
        bio: 'Desarrolladora full stack con experiencia en aplicaciones modernas y emprendimiento tech.',
        company: 'StartupHub',
        role: 'developer',
        level: 'mid',
      },
      linkedinData: {
        headline: 'Full Stack Developer | React & Next.js | Startup Founder',
        summary: 'Desarrolladora full stack y co-fundadora de StartupHub, especializada en React y Next.js.',
        experience: [
          {
            title: 'Co-Founder & Full Stack Developer',
            company: 'StartupHub',
            duration: '2020 - Presente'
          }
        ],
        skills: ['React', 'Next.js', 'TypeScript', 'GraphQL', 'Node.js', 'PostgreSQL'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.85,
    commonTags: ['Technology', 'Business', 'Networking'],
  },
  {
    user: {
      id: 'match-4',
      name: 'Luis Fernández',
      firstName: 'Luis',
      lastName: 'Fernández',
      email: 'luis.fernandez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/luis-fernandez',
      preferences: ['Technology', 'Sports', 'Fitness', 'Networking'],
      tags: ['Technology', 'Sports', 'Fitness', 'Networking'],
      role: 'developer' as const,
      level: 'junior' as const,
      profile: {
        bio: 'Desarrollador junior apasionado por la tecnología y el fitness. Siempre aprendiendo algo nuevo.',
        company: 'TechGym',
        role: 'developer',
        level: 'junior',
      },
      linkedinData: {
        headline: 'Junior Full Stack Developer | Fitness Enthusiast',
        summary: 'Desarrollador junior con pasión por crear aplicaciones web y mantener un estilo de vida activo.',
        experience: [
          {
            title: 'Junior Full Stack Developer',
            company: 'TechGym',
            duration: '2023 - Presente'
          }
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.78,
    commonTags: ['Technology', 'Sports', 'Networking'],
  },
  {
    user: {
      id: 'match-5',
      name: 'Sofía Ramírez',
      firstName: 'Sofía',
      lastName: 'Ramírez',
      email: 'sofia.ramirez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/sofia-ramirez',
      preferences: ['Technology', 'Design', 'Art', 'Photography', 'Learning'],
      tags: ['Technology', 'Design', 'Art', 'Photography', 'Learning'],
      role: 'developer' as const,
      level: 'senior' as const,
      profile: {
        bio: 'Desarrolladora senior especializada en UI/UX y diseño de interfaces. Amante del arte y la fotografía.',
        company: 'CreativeTech Studio',
        role: 'developer',
        level: 'senior',
      },
      linkedinData: {
        headline: 'Senior UI/UX Developer | Design Systems Expert',
        summary: 'Desarrolladora senior con 7 años de experiencia combinando código y diseño para crear experiencias excepcionales.',
        experience: [
          {
            title: 'Senior UI/UX Developer',
            company: 'CreativeTech Studio',
            duration: '2018 - Presente'
          }
        ],
        skills: ['React', 'Figma', 'Design Systems', 'CSS', 'TypeScript', 'Illustration'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.82,
    commonTags: ['Technology', 'Design', 'Learning'],
  },
  {
    user: {
      id: 'match-6',
      name: 'Diego Morales',
      firstName: 'Diego',
      lastName: 'Morales',
      email: 'diego.morales@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/diego-morales',
      preferences: ['Technology', 'Gaming', 'Entrepreneurship', 'Investment'],
      tags: ['Technology', 'Gaming', 'Entrepreneurship', 'Investment'],
      role: 'developer' as const,
      level: 'lead' as const,
      profile: {
        bio: 'Tech Lead especializado en gaming y aplicaciones interactivas. Inversor en startups tech.',
        company: 'GameTech Innovations',
        role: 'developer',
        level: 'lead',
      },
      linkedinData: {
        headline: 'Tech Lead | Gaming & Interactive Applications | Angel Investor',
        summary: 'Tech Lead con 10 años de experiencia en desarrollo de juegos y aplicaciones interactivas.',
        experience: [
          {
            title: 'Tech Lead',
            company: 'GameTech Innovations',
            duration: '2017 - Presente'
          }
        ],
        skills: ['Unity', 'C#', 'JavaScript', 'Game Development', 'Team Leadership'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.75,
    commonTags: ['Technology', 'Entrepreneurship'],
  },
  {
    user: {
      id: 'match-7',
      name: 'Laura Sánchez',
      firstName: 'Laura',
      lastName: 'Sánchez',
      email: 'laura.sanchez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/laura-sanchez',
      preferences: ['Technology', 'Education', 'Mentorship', 'Learning', 'Networking'],
      tags: ['Technology', 'Education', 'Mentorship', 'Learning', 'Networking'],
      role: 'volunteer' as const,
      profile: {
        bio: 'Voluntaria apasionada por enseñar programación y mentoría de desarrolladores junior.',
        company: 'CodeForGood',
        role: 'volunteer',
      },
      linkedinData: {
        headline: 'Tech Volunteer | Programming Instructor | Mentor',
        summary: 'Voluntaria dedicada a enseñar programación y apoyar a desarrolladores en sus primeros pasos.',
        experience: [
          {
            title: 'Programming Instructor & Mentor',
            company: 'CodeForGood',
            duration: '2020 - Presente'
          }
        ],
        skills: ['Teaching', 'Mentoring', 'JavaScript', 'Python', 'Web Development'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.90,
    commonTags: ['Technology', 'Learning', 'Networking', 'Mentorship'],
  },
  {
    user: {
      id: 'match-8',
      name: 'Roberto Jiménez',
      firstName: 'Roberto',
      lastName: 'Jiménez',
      email: 'roberto.jimenez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/roberto-jimenez',
      preferences: ['Technology', 'Business', 'Consulting', 'Networking'],
      tags: ['Technology', 'Business', 'Consulting', 'Networking'],
      role: 'tech_unit' as const,
      profile: {
        bio: 'Director de unidad tecnológica especializado en transformación digital y consultoría estratégica.',
        company: 'Digital Transformation Unit',
        role: 'tech_unit',
      },
      linkedinData: {
        headline: 'Tech Unit Director | Digital Transformation Expert',
        summary: 'Director de unidad tecnológica con 15 años de experiencia en transformación digital y consultoría.',
        experience: [
          {
            title: 'Tech Unit Director',
            company: 'Digital Transformation Unit',
            duration: '2015 - Presente'
          }
        ],
        skills: ['Digital Transformation', 'Strategy', 'Consulting', 'Technology Leadership'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.80,
    commonTags: ['Technology', 'Business', 'Networking'],
  },
  {
    user: {
      id: 'match-9',
      name: 'Patricia López',
      firstName: 'Patricia',
      lastName: 'López',
      email: 'patricia.lopez@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/patricia-lopez',
      preferences: ['Technology', 'Marketing', 'Business', 'Networking', 'Entrepreneurship'],
      tags: ['Technology', 'Marketing', 'Business', 'Networking', 'Entrepreneurship'],
      role: 'tech_event_company' as const,
      profile: {
        bio: 'CEO de empresa de eventos tech. Organizadora de conferencias y meetups tecnológicos.',
        company: 'TechEvents Pro',
        role: 'tech_event_company',
      },
      linkedinData: {
        headline: 'CEO | Tech Events Company | Conference Organizer',
        summary: 'CEO de TechEvents Pro, especializada en organizar conferencias y eventos tecnológicos de alto nivel.',
        experience: [
          {
            title: 'CEO & Founder',
            company: 'TechEvents Pro',
            duration: '2018 - Presente'
          }
        ],
        skills: ['Event Planning', 'Marketing', 'Business Development', 'Tech Community'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.87,
    commonTags: ['Technology', 'Business', 'Networking', 'Entrepreneurship'],
  },
  {
    user: {
      id: 'match-10',
      name: 'Andrés Torres',
      firstName: 'Andrés',
      lastName: 'Torres',
      email: 'andres.torres@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/andres-torres',
      preferences: ['Technology', 'Music', 'Art', 'Networking', 'Collaboration'],
      tags: ['Technology', 'Music', 'Art', 'Networking', 'Collaboration'],
      role: 'developer' as const,
      level: 'architect' as const,
      profile: {
        bio: 'Software Architect especializado en sistemas de audio y música digital. Músico aficionado.',
        company: 'AudioTech Systems',
        role: 'developer',
        level: 'architect',
      },
      linkedinData: {
        headline: 'Software Architect | Audio & Music Technology | Musician',
        summary: 'Software Architect con 12 años de experiencia en sistemas de audio y tecnología musical.',
        experience: [
          {
            title: 'Software Architect',
            company: 'AudioTech Systems',
            duration: '2014 - Presente'
          }
        ],
        skills: ['System Architecture', 'Audio Processing', 'C++', 'Real-time Systems', 'Music Technology'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.72,
    commonTags: ['Technology', 'Networking', 'Collaboration'],
  },
  {
    user: {
      id: 'match-11',
      name: 'Carmen Vega',
      firstName: 'Carmen',
      lastName: 'Vega',
      email: 'carmen.vega@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/carmen-vega',
      preferences: ['Technology', 'Travel', 'Photography', 'Networking', 'Learning'],
      tags: ['Technology', 'Travel', 'Photography', 'Networking', 'Learning'],
      role: 'developer' as const,
      level: 'mid' as const,
      profile: {
        bio: 'Desarrolladora nómada digital. Especializada en desarrollo móvil y fotografía de viajes.',
        company: 'RemoteTech',
        role: 'developer',
        level: 'mid',
      },
      linkedinData: {
        headline: 'Mobile Developer | Digital Nomad | Travel Photographer',
        summary: 'Desarrolladora móvil trabajando remotamente mientras viaja por el mundo.',
        experience: [
          {
            title: 'Mobile Developer',
            company: 'RemoteTech',
            duration: '2021 - Presente'
          }
        ],
        skills: ['React Native', 'iOS', 'Android', 'Mobile Development', 'Photography'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.79,
    commonTags: ['Technology', 'Networking', 'Learning'],
  },
  {
    user: {
      id: 'match-12',
      name: 'Miguel Herrera',
      firstName: 'Miguel',
      lastName: 'Herrera',
      email: 'miguel.herrera@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/miguel-herrera',
      preferences: ['Technology', 'Finance', 'Investment', 'Business', 'Networking'],
      tags: ['Technology', 'Finance', 'Investment', 'Business', 'Networking'],
      role: 'developer' as const,
      level: 'senior' as const,
      profile: {
        bio: 'Desarrollador senior especializado en fintech y sistemas financieros. Interesado en inversiones.',
        company: 'FinTech Solutions',
        role: 'developer',
        level: 'senior',
      },
      linkedinData: {
        headline: 'Senior FinTech Developer | Financial Systems Expert',
        summary: 'Desarrollador senior con 6 años de experiencia en sistemas financieros y tecnología bancaria.',
        experience: [
          {
            title: 'Senior FinTech Developer',
            company: 'FinTech Solutions',
            duration: '2019 - Presente'
          }
        ],
        skills: ['Java', 'Spring Boot', 'Blockchain', 'Financial Systems', 'Security'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.83,
    commonTags: ['Technology', 'Business', 'Networking'],
  },
  {
    user: {
      id: 'match-13',
      name: 'Isabel Castro',
      firstName: 'Isabel',
      lastName: 'Castro',
      email: 'isabel.castro@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/isabel-castro',
      preferences: ['Technology', 'Healthcare', 'Education', 'Mentorship', 'Networking'],
      tags: ['Technology', 'Healthcare', 'Education', 'Mentorship', 'Networking'],
      role: 'event_organizer' as const,
      profile: {
        bio: 'Organizadora de eventos tech enfocados en salud y educación. Especialista en eventos híbridos.',
        company: 'HealthTech Events',
        role: 'event_organizer',
      },
      linkedinData: {
        headline: 'Tech Event Organizer | Healthcare & Education Focus',
        summary: 'Organizadora de eventos tecnológicos especializada en salud digital y tecnología educativa.',
        experience: [
          {
            title: 'Event Organizer & Community Manager',
            company: 'HealthTech Events',
            duration: '2020 - Presente'
          }
        ],
        skills: ['Event Planning', 'Community Management', 'Healthcare Tech', 'EdTech'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.85,
    commonTags: ['Technology', 'Education', 'Mentorship', 'Networking'],
  },
  {
    user: {
      id: 'match-14',
      name: 'Fernando Ruiz',
      firstName: 'Fernando',
      lastName: 'Ruiz',
      email: 'fernando.ruiz@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/fernando-ruiz',
      preferences: ['Technology', 'Engineering', 'Sports', 'Fitness', 'Networking'],
      tags: ['Technology', 'Engineering', 'Sports', 'Fitness', 'Networking'],
      role: 'developer' as const,
      level: 'senior' as const,
      profile: {
        bio: 'Ingeniero de software senior. Apasionado por la ingeniería de sistemas y el deporte.',
        company: 'Engineering Systems Corp',
        role: 'developer',
        level: 'senior',
      },
      linkedinData: {
        headline: 'Senior Software Engineer | Systems Engineering Expert',
        summary: 'Ingeniero de software senior con 9 años de experiencia en ingeniería de sistemas complejos.',
        experience: [
          {
            title: 'Senior Software Engineer',
            company: 'Engineering Systems Corp',
            duration: '2018 - Presente'
          }
        ],
        skills: ['Systems Engineering', 'C++', 'Python', 'Distributed Systems', 'Performance Optimization'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.76,
    commonTags: ['Technology', 'Engineering', 'Sports', 'Networking'],
  },
  {
    user: {
      id: 'match-15',
      name: 'Valentina Mendoza',
      firstName: 'Valentina',
      lastName: 'Mendoza',
      email: 'valentina.mendoza@example.com',
      linkedinUrl: 'https://www.linkedin.com/in/valentina-mendoza',
      preferences: ['Technology', 'Design', 'Art', 'Reading', 'Learning'],
      tags: ['Technology', 'Design', 'Art', 'Reading', 'Learning'],
      role: 'developer' as const,
      level: 'mid' as const,
      profile: {
        bio: 'Desarrolladora frontend con pasión por el diseño, arte y literatura. Siempre aprendiendo.',
        company: 'ArtTech Studio',
        role: 'developer',
        level: 'mid',
      },
      linkedinData: {
        headline: 'Frontend Developer | Design & Art Enthusiast',
        summary: 'Desarrolladora frontend que combina código con arte y diseño para crear experiencias únicas.',
        experience: [
          {
            title: 'Frontend Developer',
            company: 'ArtTech Studio',
            duration: '2022 - Presente'
          }
        ],
        skills: ['React', 'Design Systems', 'Illustration', 'CSS', 'Creative Coding'],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    matchScore: 0.81,
    commonTags: ['Technology', 'Design', 'Learning'],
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
  getMockMatches: (_userId: string) => {
    return MOCK_MATCHES;
  },

  // Verificar si estamos en modo mock
  isMockMode: (): boolean => {
    return import.meta.env.VITE_MOCK_MODE === 'true' || 
           localStorage.getItem('mock_mode') === 'true';
  },
};
