import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Zap } from 'lucide-react';
import { gsap } from 'gsap';
import LogoParticles from '../components/LogoParticles';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import AnimatedButton from '../components/AnimatedButton';
import AnimatedLogo from '../components/AnimatedLogo';
import LogoText from '../components/LogoText';
import PageTransition from '../components/PageTransition';
import { authService } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (formRef.current) {
      const inputs = formRef.current.querySelectorAll('input');
      gsap.fromTo(
        inputs,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email inválido';
    }

    setError(newErrors.email || '');
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Según oas.yml: POST /auth/login envía OTP
      await authService.login({ email });
      
      navigate('/verify-otp', { state: { email, isLogin: true } });
    } catch (error: any) {
      setError(error.response?.data?.message || error.message || 'Error al solicitar OTP. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = () => {
    // Activar modo mock
    localStorage.setItem('mock_mode', 'true');
    // Hacer login con usuario mock
    const result = authService.loginMock();
    localStorage.setItem('auth_token', result.token);
    localStorage.setItem('mock_user', 'true');
    window.location.reload();
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <LogoParticles />
        <div className="max-w-lg w-full relative z-10">
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-4 mb-6">
              <AnimatedLogo size="large" />
              <LogoText />
            </div>
            <AnimatedText split delay={0.2}>
              <h1 className="text-4xl font-bold text-white mb-2">
                Iniciar Sesión
              </h1>
            </AnimatedText>
            <AnimatedText delay={0.5}>
              <p className="text-gray-300">
                Ingresa tu email para recibir el código de verificación
              </p>
            </AnimatedText>
          </div>

          <AnimatedCard delay={0.3}>
            <div className="card backdrop-blur-md bg-gray-800/50 border border-blue-500/20">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                    <Mail className="inline w-4 h-4 mr-1 text-blue-400" />
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`input-field bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 ${error ? 'border-red-500' : ''}`}
                    placeholder="tu@email.com"
                    required
                  />
                  {error && (
                    <p className="mt-1 text-sm text-red-400">{error}</p>
                  )}
                </div>

                {/* Submit button */}
                <AnimatedButton
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Enviando OTP...' : 'Enviar Código OTP'}
                </AnimatedButton>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-800/50 text-gray-400">o</span>
                  </div>
                </div>

                {/* Quick login button */}
                <AnimatedButton
                  type="button"
                  onClick={handleQuickLogin}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/50"
                >
                  <Zap className="w-5 h-5" />
                  Entrar con Usuario Demo (Sin Backend)
                </AnimatedButton>

                {/* Link to register */}
                <div className="text-center pt-4">
                  <p className="text-gray-400 text-sm">
                    ¿No tienes una cuenta?{' '}
                    <Link
                      to="/register"
                      className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200 underline"
                    >
                      Regístrate aquí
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
