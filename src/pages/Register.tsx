import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Linkedin, User as UserIcon, Tag, Zap } from 'lucide-react';
import { gsap } from 'gsap';
import LogoParticles from '../components/LogoParticles';
import AnimatedLogo from '../components/AnimatedLogo';
import LogoText from '../components/LogoText';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import AnimatedButton from '../components/AnimatedButton';
import PageTransition from '../components/PageTransition';
import { authService } from '../services/api';
import type { RegisterData, UserRole, DeveloperLevel } from '../types';

// Preferencias válidas según el OAS
const VALID_PREFERENCES = [
  // Profesionales
  'Technology',
  'Marketing',
  'Finance',
  'Design',
  'Sales',
  'Healthcare',
  'Education',
  'Legal',
  'Engineering',
  'Consulting',
  // Personales
  'Sports',
  'Music',
  'Art',
  'Travel',
  'Gaming',
  'Reading',
  'Food',
  'Photography',
  'Fitness',
  'Movies',
  // Objetivos
  'Networking',
  'Learning',
  'Business',
  'Mentorship',
  'Investment',
  'Career Change',
  'Entrepreneurship',
  'Collaboration',
] as const;

const PREFERENCE_CATEGORIES = {
  Profesionales: ['Technology', 'Marketing', 'Finance', 'Design', 'Sales', 'Healthcare', 'Education', 'Legal', 'Engineering', 'Consulting'],
  Personales: ['Sports', 'Music', 'Art', 'Travel', 'Gaming', 'Reading', 'Food', 'Photography', 'Fitness', 'Movies'],
  Objetivos: ['Networking', 'Learning', 'Business', 'Mentorship', 'Investment', 'Career Change', 'Entrepreneurship', 'Collaboration'],
};

const ROLES: { value: UserRole; label: string }[] = [
  { value: 'developer', label: 'Desarrollador' },
  { value: 'volunteer', label: 'Voluntario' },
  { value: 'tech_unit', label: 'Unidad de Tecnología' },
  { value: 'tech_event_company', label: 'Empresa de Eventos Tech' },
  { value: 'event_organizer', label: 'Organizador de Eventos' }
];

const LEVELS: { value: DeveloperLevel; label: string }[] = [
  { value: 'junior', label: 'Junior' },
  { value: 'mid', label: 'Mid' },
  { value: 'senior', label: 'Senior' },
  { value: 'lead', label: 'Lead' },
  { value: 'architect', label: 'Architect' }
];

export default function Register() {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [linkedinValidationMessage, setLinkedinValidationMessage] = useState<string>('');
  const [formData, setFormData] = useState<RegisterData>({
    firstName: '',
    lastName: '',
    email: '',
    linkedinUrl: '',
    tags: [],
    role: 'developer',
    level: 'mid'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (formRef.current) {
      const inputs = formRef.current.querySelectorAll('input, select');
      inputs.forEach((input: Element, index: number) => {
        gsap.fromTo(
          input,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, delay: 0.1 * index, ease: 'power2.out' }
        );
      });
    }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es requerido';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Los apellidos son requeridos';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }
    // LinkedIn es opcional según el OAS, pero si se proporciona debe ser válida
    if (formData.linkedinUrl.trim() && !formData.linkedinUrl.includes('linkedin.com')) {
      newErrors.linkedinUrl = 'Debe ser una URL válida de LinkedIn';
    }
    if (formData.tags.length === 0) {
      newErrors.tags = 'Debes seleccionar al menos una preferencia';
    } else {
      // Validar que todas las preferencias sean válidas según el OAS
      const invalidPreferences = formData.tags.filter(tag => !VALID_PREFERENCES.includes(tag as any));
      if (invalidPreferences.length > 0) {
        newErrors.tags = `Las siguientes preferencias no son válidas: ${invalidPreferences.join(', ')}`;
      }
    }
    if (formData.role === 'developer' && !formData.level) {
      newErrors.level = 'El nivel es requerido para desarrolladores';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Nota: Según el OAS, no hay endpoint para obtener datos de LinkedIn antes del registro.
  // El backend procesa el linkedinUrl durante el registro automáticamente.
  // Este botón valida la URL de LinkedIn antes de enviar.
  const handleValidateLinkedIn = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Prevenir cualquier comportamiento por defecto
    
    if (!formData.linkedinUrl.trim()) {
      setErrors({ ...errors, linkedinUrl: 'Ingresa una URL de LinkedIn primero' });
      setLinkedinValidationMessage('');
      return;
    }

    // Validar formato básico de URL de LinkedIn
    const linkedinPattern = /^https?:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/i;
    if (!linkedinPattern.test(formData.linkedinUrl.trim())) {
      setErrors({ ...errors, linkedinUrl: 'La URL de LinkedIn no tiene un formato válido. Ejemplo: https://linkedin.com/in/tu-perfil' });
      setLinkedinValidationMessage('');
      return;
    }

    // Si la URL es válida, limpiar el error y mostrar mensaje de éxito
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors.linkedinUrl;
      return newErrors;
    });
    
    setLinkedinValidationMessage('✓ URL de LinkedIn válida. El backend procesará esta URL durante el registro.');
    
    // Limpiar el mensaje después de 3 segundos
    setTimeout(() => {
      setLinkedinValidationMessage('');
    }, 3000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    console.log('=== handleSubmit llamado ===');
    console.log('FormData:', formData);
    
    const isValid = validateForm();
    console.log('Validación del formulario:', isValid);
    console.log('Errores encontrados:', errors);
    
    if (!isValid) {
      console.log('Formulario no válido, deteniendo envío');
      setLoading(false);
      return;
    }

    setLoading(true);
    console.log('Iniciando envío del registro...');
    try {
      // Según oas.yml: POST /auth/register envía OTP automáticamente
      // Necesitamos enviar: email, name, preferences, linkedinUrl (opcional)
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();
      if (fullName.length < 2) {
        setErrors({ submit: 'El nombre completo debe tener al menos 2 caracteres' });
        setLoading(false);
        return;
      }

      // Validar que haya al menos 1 preference según OAS
      if (formData.tags.length === 0) {
        setErrors({ tags: 'Debes seleccionar al menos una preferencia' });
        setLoading(false);
        return;
      }

      // Construir payload según OAS: email, name, preferences (required), linkedinUrl (opcional)
      const registerPayload: {
        email: string;
        name: string;
        preferences: string[];
        linkedinUrl?: string;
      } = {
        email: formData.email.trim(),
        name: fullName,
        preferences: formData.tags, // Ya validado que son del enum correcto
      };

      // Agregar linkedinUrl solo si tiene valor (opcional según OAS)
      if (formData.linkedinUrl && formData.linkedinUrl.trim()) {
        registerPayload.linkedinUrl = formData.linkedinUrl.trim();
      }

      console.log('=== INICIANDO REGISTRO ===');
      console.log('Payload a enviar:', registerPayload);
      console.log('URL del backend:', import.meta.env.VITE_API_BASE_URL || 'https://427b-181-58-39-4.ngrok-free.app/api/v1');
      
      const result = await authService.register(registerPayload);
      
      console.log('Resultado del registro:', result);
      
      // Según OAS, el registro retorna 201 con MessageResponse
      // Verificar que la respuesta sea exitosa
      if (!result) {
        throw new Error('No se recibió respuesta del servidor');
      }
      
      // El OAS indica que retorna un MessageResponse con campo 'message'
      // Si no hay message, podría ser que la respuesta sea diferente
      if (result.message) {
        console.log('Registro exitoso:', result.message);
      }
      
      // Guardar datos del formulario en localStorage para completar después de verificar OTP
      localStorage.setItem('pending_registration', JSON.stringify(formData));
      
      // Navegar a verificación OTP
      navigate('/verify-otp', { state: { email: formData.email } });
    } catch (error: any) {
      console.error('Error en registro:', error);
      
      // Manejar diferentes tipos de errores
      let errorMessage = 'Error al registrar. Intenta nuevamente.';
      
      if (error.response) {
        // Error de respuesta del servidor
        const status = error.response.status;
        const data = error.response.data;
        
        if (status === 400) {
          errorMessage = data?.message || 'Datos inválidos. Verifica que todos los campos sean correctos.';
        } else if (status === 409) {
          errorMessage = data?.message || 'Ya existe un usuario con este email.';
        } else if (status === 422) {
          errorMessage = data?.message || 'Error de validación. Verifica los datos ingresados.';
        } else {
          errorMessage = data?.message || `Error del servidor (${status})`;
        }
      } else if (error.request) {
        // Error de red
        errorMessage = 'No se pudo conectar con el servidor. Verifica tu conexión.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setErrors({ submit: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = () => {
    // Activar modo mock
    localStorage.setItem('mock_mode', 'true');
    // Hacer login con usuario mock
    authService.loginMock();
    // Recargar la página para que App.tsx detecte el usuario
    window.location.href = '/dashboard';
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <LogoParticles />
      <div className="max-w-2xl w-full relative z-10">
        <div className="text-center mb-8">
          <div className="flex flex-col items-center gap-4 mb-6">
            <AnimatedLogo size="large" />
            <LogoText />
          </div>
          <AnimatedText split delay={0.2}>
            <h1 className="text-4xl font-bold text-white mb-2">
              Networking de Desarrolladores
            </h1>
          </AnimatedText>
          <AnimatedText delay={0.5}>
            <p className="text-gray-300">
              Únete a nuestra comunidad y conecta con otros desarrolladores
            </p>
          </AnimatedText>
        </div>

        <AnimatedCard delay={0.3}>
          <div className="card backdrop-blur-md bg-gray-800/50 border border-blue-500/20">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-1">
                <UserIcon className="inline w-4 h-4 mr-1 text-blue-400" />
                Nombre
              </label>
                <input
                  type="text"
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className={`input-field bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 ${errors.firstName ? 'border-red-500' : ''}`}
                  placeholder="Juan"
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-400">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-1">
                  Apellidos
                </label>
                <input
                  type="text"
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className={`input-field bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 ${errors.lastName ? 'border-red-500' : ''}`}
                  placeholder="Pérez"
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-400">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                <Mail className="inline w-4 h-4 mr-1 text-blue-400" />
                Correo Electrónico
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`input-field bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 ${errors.email ? 'border-red-500' : ''}`}
                placeholder="juan.perez@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="linkedinUrl" className="block text-sm font-medium text-gray-300 mb-1">
                <Linkedin className="inline w-4 h-4 mr-1 text-blue-400" />
                URL de LinkedIn
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  id="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  className={`input-field flex-1 bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 ${errors.linkedinUrl ? 'border-red-500' : ''}`}
                  placeholder="https://www.linkedin.com/in/tu-perfil"
                />
                <button
                  type="button"
                  onClick={handleValidateLinkedIn}
                  className="btn-secondary whitespace-nowrap bg-gray-700/50 hover:bg-gray-700/70 text-gray-300 font-semibold py-2 px-4 rounded-lg border border-gray-600/50 transition-all duration-200"
                >
                  Validar URL
                </button>
              </div>
              {errors.linkedinUrl && (
                <p className="mt-1 text-sm text-red-400">{errors.linkedinUrl}</p>
              )}
              {linkedinValidationMessage && (
                <p className="mt-1 text-sm text-green-400">{linkedinValidationMessage}</p>
              )}
              <p className="mt-1 text-xs text-gray-400">
                El backend procesará esta URL durante el registro. La URL es opcional pero recomendada.
              </p>
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-1">
                Tipo de Usuario
              </label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole, level: e.target.value === 'developer' ? formData.level : undefined })}
                className="input-field bg-gray-700/50 border-gray-600 text-white focus:border-blue-500"
              >
                {ROLES.map(role => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {formData.role === 'developer' && (
              <div>
                <label htmlFor="level" className="block text-sm font-medium text-gray-300 mb-1">
                  Nivel de Desarrollador
                </label>
                <select
                  id="level"
                  value={formData.level || 'mid'}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value as DeveloperLevel })}
                  className={`input-field bg-gray-700/50 border-gray-600 text-white focus:border-blue-500 ${errors.level ? 'border-red-500' : ''}`}
                >
                  {LEVELS.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
                {errors.level && (
                  <p className="mt-1 text-sm text-red-400">{errors.level}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                <Tag className="inline w-4 h-4 mr-1 text-blue-400" />
                Preferencias (Selecciona al menos una)
              </label>
              <div className="space-y-3">
                {Object.entries(PREFERENCE_CATEGORIES).map(([category, prefs]) => (
                  <div key={category}>
                    <p className="text-xs font-semibold text-blue-400 mb-2">{category}</p>
                    <div className="flex flex-wrap gap-2">
                      {prefs.map((pref) => {
                        const isSelected = formData.tags.includes(pref);
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => {
                              if (isSelected) {
                                setFormData({ ...formData, tags: formData.tags.filter(t => t !== pref) });
                              } else {
                                setFormData({ ...formData, tags: [...formData.tags, pref] });
                              }
                            }}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                              isSelected
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                                : 'bg-gray-700/50 text-gray-300 border border-gray-600 hover:border-blue-500 hover:text-blue-400'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              {errors.tags && (
                <p className="mt-2 text-sm text-red-400">{errors.tags}</p>
              )}
              <p className="mt-2 text-xs text-gray-400">
                Selecciona las preferencias que mejor describan tus intereses profesionales, personales y objetivos
              </p>
            </div>

            {errors.submit && (
              <div className="bg-red-900/30 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
                {errors.submit}
              </div>
            )}

            <AnimatedButton
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Procesando...' : 'Registrarse'}
            </AnimatedButton>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-800/50 text-gray-400">o</span>
              </div>
            </div>

            <AnimatedButton
              type="button"
              onClick={handleQuickLogin}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/50"
            >
              <Zap className="w-5 h-5" />
              Entrar con Usuario Demo (Sin Backend)
            </AnimatedButton>

            <div className="text-center pt-4">
              <p className="text-gray-400 text-sm">
                ¿Ya tienes una cuenta?{' '}
                <Link
                  to="/login"
                  className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200 underline"
                >
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </form>
          </div>
        </AnimatedCard>
      </div>
      </div>
    </PageTransition>
  );
}
