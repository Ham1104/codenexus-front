import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { gsap } from 'gsap';
import ThreeBackground from '../components/ThreeBackground';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import AnimatedButton from '../components/AnimatedButton';
import PageTransition from '../components/PageTransition';
import { authService, userService } from '../services/api';

export default function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const otpContainerRef = useRef<HTMLDivElement>(null);
  const [email] = useState(location.state?.email || '');
  const [isLogin] = useState(location.state?.isLogin || false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate(isLogin ? '/login' : '/register');
    }
  }, [email, isLogin, navigate]);

  useEffect(() => {
    if (otpContainerRef.current) {
      const inputs = otpContainerRef.current.querySelectorAll('input');
      gsap.fromTo(
        inputs,
        {
          scale: 0,
          rotation: -180,
        },
        {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
        }
      );
    }
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Animate input on change
    const input = document.getElementById(`otp-${index}`);
    if (input && value) {
      gsap.fromTo(
        input,
        { scale: 1.2 },
        { scale: 1, duration: 0.2, ease: 'back.out(1.7)' }
      );
    }

    // Auto-focus siguiente input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const otpCode = otp.join('');
    
    // Validar según OAS: código de 6 dígitos numéricos (pattern: '^\d{6}$')
    if (otpCode.length !== 6) {
      setError('Por favor ingresa el código completo de 6 dígitos');
      return;
    }
    
    // Validar que sean solo números según el pattern del OAS
    if (!/^\d{6}$/.test(otpCode)) {
      setError('El código debe contener solo números');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Verificar OTP - esto retorna el token y usuario según oas.yml
      const result = await authService.verifyOTP({ email, otp: otpCode });
      
      console.log('OTP verificado exitosamente:', result);
      
      // Si hay datos de registro pendientes, actualizar el perfil con información adicional
      const pendingRegistration = localStorage.getItem('pending_registration');
      if (pendingRegistration && result.user) {
        const registerData = JSON.parse(pendingRegistration);
        // Actualizar preferencias si hay tags adicionales
        if (registerData.tags && registerData.tags.length > 0) {
          await userService.updatePreferences(registerData.tags);
        }
        localStorage.removeItem('pending_registration');
      }

      // Obtener el usuario actualizado después de verificar OTP
      // El token ya está guardado en localStorage por verifyOTP
      let userData = result.user;
      
      // Si no viene el usuario en la respuesta, obtenerlo del endpoint
      if (!userData) {
        try {
          userData = await authService.getCurrentUser();
          console.log('Usuario obtenido del endpoint:', userData);
        } catch (err) {
          console.error('Error al obtener usuario:', err);
          // Si falla, intentar usar los datos del resultado
          if (result.user) {
            userData = result.user;
          }
        }
      }
      
      // Asegurar que tenemos un usuario válido
      if (!userData) {
        throw new Error('No se pudo obtener la información del usuario');
      }

      // Guardar el usuario en localStorage para que App.tsx lo detecte
      if (userData) {
        localStorage.setItem('current_user', JSON.stringify(userData));
      }

      // Disparar evento personalizado para que App.tsx actualice el estado
      window.dispatchEvent(new CustomEvent('userAuthenticated', { detail: userData }));

      // Navegar al dashboard
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Código OTP inválido. Intenta nuevamente.');
      setOtp(['', '', '', '', '', '']);
      document.getElementById('otp-0')?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResending(true);
    setError('');
    try {
      // Según oas.yml: POST /auth/resend-otp para reenviar OTP
      await authService.resendOTP({ email });
      setOtp(['', '', '', '', '', '']);
      document.getElementById('otp-0')?.focus();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al reenviar código. Intenta nuevamente.');
    } finally {
      setResending(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <ThreeBackground />
      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <AnimatedCard delay={0.2}>
            <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-primary-600" />
            </div>
          </AnimatedCard>
          <AnimatedText delay={0.3}>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Verifica tu Correo
            </h1>
          </AnimatedText>
          <AnimatedText delay={0.5}>
            <p className="text-gray-600">
              Hemos enviado un código de verificación a
            </p>
          </AnimatedText>
          <AnimatedText delay={0.7}>
            <p className="text-gray-900 font-semibold mt-1">{email}</p>
          </AnimatedText>
        </div>

        <AnimatedCard delay={0.4}>
          <div className="card backdrop-blur-sm bg-white/90">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                Ingresa el código de 6 dígitos
              </label>
              <div ref={otpContainerRef} className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ''))}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    autoFocus={index === 0}
                  />
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <AnimatedButton
              type="submit"
              disabled={loading || otp.join('').length !== 6}
              className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Verificando...' : 'Verificar Código'}
            </AnimatedButton>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={resending}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium disabled:opacity-50"
              >
                {resending ? 'Reenviando...' : '¿No recibiste el código? Reenviar'}
              </button>
            </div>
          </form>
          </div>
        </AnimatedCard>
      </div>
      </div>
    </PageTransition>
  );
}
