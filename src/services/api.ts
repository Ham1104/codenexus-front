import axios from 'axios';
import type { 
  User, 
  OTPRequest, 
  OTPVerification, 
  Match 
} from '../types';
import { mockAuthService } from './mockAuth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://427b-181-58-39-4.ngrok-free.app/api/v1';

// Detectar si estamos en modo mock
const isMockMode = (): boolean => {
  // Solo activar modo mock si explícitamente se solicita
  // NO activar automáticamente si no hay VITE_API_BASE_URL, ya que tenemos un fallback
  return import.meta.env.VITE_MOCK_MODE === 'true' || 
         localStorage.getItem('mock_mode') === 'true';
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    // Headers para ngrok (si es necesario)
    'ngrok-skip-browser-warning': 'true',
  },
});

// Interceptor para agregar token de autenticación si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores y usar mocks
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Si el error es de conexión y estamos en modo mock, usar mocks
    if (isMockMode() && (error.code === 'ERR_NETWORK' || error.response?.status >= 500)) {
      throw { useMock: true, originalError: error };
    }
    throw error;
  }
);

// Función para normalizar el usuario del backend al formato del frontend
const normalizeUser = (user: any): User => {
  // Si ya tiene firstName y lastName, mantenerlos
  if (user.firstName && user.lastName) {
    return {
      ...user,
      name: user.name || `${user.firstName} ${user.lastName}`,
      tags: user.tags || user.preferences || [],
      preferences: user.preferences || user.tags || [],
    };
  }
  
  // Si tiene 'name', dividirlo en firstName y lastName
  if (user.name && !user.firstName) {
    const nameParts = user.name.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    
    return {
      ...user,
      firstName,
      lastName,
      tags: user.preferences || user.tags || [],
      preferences: user.preferences || user.tags || [],
    };
  }
  
  // Si no tiene name, usar email como fallback
  return {
    ...user,
    name: user.name || user.email || 'Usuario',
    firstName: user.firstName || user.email?.split('@')[0] || 'Usuario',
    lastName: user.lastName || '',
    tags: user.preferences || user.tags || [],
    preferences: user.preferences || user.tags || [],
  };
};

export const authService = {
  // Reenviar OTP (POST /auth/resend-otp según oas.yml)
  resendOTP: async (data: OTPRequest) => {
    if (isMockMode()) {
      return { message: 'OTP reenviado (modo mock)' };
    }
    try {
      // Según oas.yml: POST /auth/resend-otp requiere email
      const response = await api.post('/auth/resend-otp', { email: data.email });
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        return { message: 'OTP reenviado (modo mock)' };
      }
      throw error;
    }
  },

  // Login para solicitar OTP (POST /auth/login según oas.yml)
  login: async (data: OTPRequest) => {
    if (isMockMode()) {
      return { message: 'OTP enviado (modo mock)' };
    }
    try {
      const response = await api.post('/auth/login', { email: data.email });
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        return { message: 'OTP enviado (modo mock)' };
      }
      throw error;
    }
  },

  verifyOTP: async (data: OTPVerification) => {
    if (isMockMode()) {
      const result = mockAuthService.loginMock();
      return { token: result.token, user: result.user };
    }
    try {
      // Según oas.yml: POST /auth/verify-otp requiere { email, code }
      const response = await api.post('/auth/verify-otp', {
        email: data.email,
        code: data.otp, // oas.yml usa 'code' no 'otp'
      });
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
      }
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        const result = mockAuthService.loginMock();
        return { token: result.token, user: result.user };
      }
      throw error;
    }
  },

  register: async (data: { email: string; name: string; preferences: string[]; linkedinUrl?: string }) => {
    console.log('=== authService.register llamado ===');
    console.log('Datos recibidos:', data);
    console.log('Modo mock activo?', isMockMode());
    console.log('URL base:', API_BASE_URL);
    
    if (isMockMode()) {
      console.log('Usando modo mock para registro');
      return { message: 'OTP enviado (modo mock)' };
    }
    try {
      // Según oas.yml: POST /auth/register requiere email, name, preferences
      // linkedinUrl es opcional
      const payload: {
        email: string;
        name: string;
        preferences: string[];
        linkedinUrl?: string;
      } = {
        email: data.email,
        name: data.name,
        preferences: data.preferences,
      };
      
      // Agregar linkedinUrl solo si está presente y no está vacío
      if (data.linkedinUrl && data.linkedinUrl.trim()) {
        payload.linkedinUrl = data.linkedinUrl.trim();
      }
      
      console.log('API Register - Enviando payload:', JSON.stringify(payload, null, 2));
      console.log('API Register - URL completa:', `${API_BASE_URL}/auth/register`);
      
      const response = await api.post('/auth/register', payload);
      console.log('API Register - Respuesta exitosa:', response.status, response.data);
      return response.data;
    } catch (error: any) {
      console.error('API Register - Error completo:', {
        message: error.message,
        code: error.code,
        response: error.response ? {
          status: error.response.status,
          data: error.response.data,
          headers: error.response.headers,
        } : null,
        request: error.request ? 'Request enviado pero sin respuesta' : null,
      });
      
      if (error.useMock) {
        console.log('Usando modo mock debido a error');
        return { message: 'OTP enviado (modo mock)' };
      }
      // Re-lanzar el error para que el componente lo maneje
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('mock_user');
    localStorage.removeItem('current_user');
    // Disparar evento para que App.tsx actualice el estado
    window.dispatchEvent(new CustomEvent('userLoggedOut'));
  },

  getCurrentUser: async (): Promise<User> => {
    if (isMockMode()) {
      const mockUser = mockAuthService.getMockUser();
      if (mockUser) {
        return normalizeUser(mockUser);
      }
      throw new Error('No hay usuario mock');
    }
    try {
      // Según oas.yml, el endpoint es GET /users/me
      const response = await api.get('/users/me');
      const normalized = normalizeUser(response.data);
      console.log('Usuario normalizado:', normalized);
      return normalized;
    } catch (error: any) {
      console.error('Error al obtener usuario:', error);
      if (error.useMock) {
        const mockUser = mockAuthService.getMockUser();
        if (mockUser) {
          return normalizeUser(mockUser);
        }
      }
      throw error;
    }
  },

  // Método para login directo en modo mock
  loginMock: () => {
    const result = mockAuthService.loginMock();
    return { token: result.token, user: result.user };
  },
};

export const userService = {
  getProfile: async (userId: string): Promise<User> => {
    if (isMockMode()) {
      const mockUser = mockAuthService.getMockUser();
      if (mockUser && mockUser.id === userId) {
        return mockUser;
      }
      // Retornar usuario mock por defecto
      return mockUser || mockAuthService.getMockUser()!;
    }
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        return mockAuthService.getMockUser()!;
      }
      throw error;
    }
  },

  updateProfile: async (_userId: string, data: Partial<User>): Promise<User> => {
    if (isMockMode()) {
      const mockUser = mockAuthService.getMockUser();
      const updatedUser = { ...mockUser!, ...data, updatedAt: new Date().toISOString() };
      localStorage.setItem('mock_user', JSON.stringify(updatedUser));
      return updatedUser;
    }
    try {
      // Según oas.yml, el endpoint es PATCH /users/me
      const response = await api.patch('/users/me', {
        name: data.firstName && data.lastName ? `${data.firstName} ${data.lastName}` : undefined,
        profile: {
          linkedin: data.linkedinUrl,
          bio: data.linkedinData?.summary,
        },
      });
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        const mockUser = mockAuthService.getMockUser();
        const updatedUser = { ...mockUser!, ...data, updatedAt: new Date().toISOString() };
        localStorage.setItem('mock_user', JSON.stringify(updatedUser));
        return updatedUser;
      }
      throw error;
    }
  },

  getMatches: async (userId: string): Promise<Match[]> => {
    if (isMockMode()) {
      const matches = mockAuthService.getMockMatches(userId);
      // Normalizar los usuarios en los matches
      return matches.map(match => ({
        ...match,
        user: normalizeUser(match.user),
      }));
    }
    try {
      // Según oas.yml, el endpoint es GET /matches/global
      // Retorna MatchResult[] con: userId, name, email, linkedinUrl, matchScore, commonPreferences, preferences
      const response = await api.get('/matches/global');
      console.log('API GetMatches - Respuesta del backend:', response.data);
      
      // Transformar la respuesta del backend al formato Match esperado por el frontend
      return response.data.map((matchResult: any) => {
        // Construir el objeto User a partir de los campos del MatchResult
        const user: User = {
          id: matchResult.userId,
          email: matchResult.email,
          name: matchResult.name,
          linkedinUrl: matchResult.linkedinUrl || null,
          preferences: matchResult.preferences || [],
          tags: matchResult.preferences || [], // Alias para compatibilidad
        };
        
        // Normalizar el usuario (agregar firstName, lastName, etc.)
        const normalizedUser = normalizeUser(user);
        
        // Retornar en formato Match
        return {
          user: normalizedUser,
          matchScore: matchResult.matchScore,
          commonTags: matchResult.commonPreferences || [], // commonPreferences -> commonTags
        };
      });
    } catch (error: any) {
      console.error('API GetMatches - Error:', error);
      if (error.useMock) {
        const matches = mockAuthService.getMockMatches(userId);
        return matches.map(match => ({
          ...match,
          user: normalizeUser(match.user),
        }));
      }
      throw error;
    }
  },

  updatePreferences: async (preferences: string[]): Promise<User> => {
    if (isMockMode()) {
      const mockUser = mockAuthService.getMockUser();
      const updatedUser = { ...mockUser!, tags: preferences, updatedAt: new Date().toISOString() };
      localStorage.setItem('mock_user', JSON.stringify(updatedUser));
      return updatedUser;
    }
    try {
      // Según oas.yml: PATCH /users/me/preferences
      const response = await api.patch('/users/me/preferences', { preferences });
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        const mockUser = mockAuthService.getMockUser();
        const updatedUser = { ...mockUser!, tags: preferences, updatedAt: new Date().toISOString() };
        localStorage.setItem('mock_user', JSON.stringify(updatedUser));
        return updatedUser;
      }
      throw error;
    }
  },
};

export const linkedinService = {
  fetchLinkedInData: async (linkedinUrl: string) => {
    if (isMockMode()) {
      // Simular datos de LinkedIn
      return {
        tags: ['React', 'TypeScript', 'JavaScript', 'Node.js'],
        headline: 'Senior Developer',
        summary: 'Experiencia en desarrollo web',
      };
    }
    try {
      const response = await api.post('/linkedin/fetch', { linkedinUrl });
      return response.data;
    } catch (error: any) {
      if (error.useMock) {
        return {
          tags: ['React', 'TypeScript', 'JavaScript', 'Node.js'],
          headline: 'Senior Developer',
          summary: 'Experiencia en desarrollo web',
        };
      }
      throw error;
    }
  },
};
