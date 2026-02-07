import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { LogOut, User as UserIcon, Users, Search } from 'lucide-react';
import { gsap } from 'gsap';
import { authService } from '../services/api';
import { useNavigate } from 'react-router-dom';
import LogoParticles from '../components/LogoParticles';
import AnimatedLogo from '../components/AnimatedLogo';
import LogoText from '../components/LogoText';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import UserBadge from '../components/UserBadge';
import PageTransition from '../components/PageTransition';
import type { User } from '../types';

interface DashboardProps {
  user: User;
  setUser: (user: User | null) => void;
}

export default function Dashboard({ user, setUser }: DashboardProps) {
  const navigate = useNavigate();
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('a, div');
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }
  }, []);

  const handleLogout = () => {
    gsap.to('.dashboard-content', {
      opacity: 0,
      y: -20,
      duration: 0.3,
      onComplete: () => {
        authService.logout();
        setUser(null);
        navigate('/register');
      },
    });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black dashboard-content relative overflow-hidden">
        <LogoParticles />
        <nav className="bg-black/50 backdrop-blur-md shadow-lg border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <AnimatedLogo size="small" />
                <LogoText />
              </Link>
              {localStorage.getItem('mock_mode') === 'true' && (
                <span className="px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full border border-yellow-300">
                  MODO DEMO
                </span>
              )}
            <div className="flex items-center gap-4">
              <Link
                to={`/profile/${user.id}`}
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors"
              >
                <UserIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Mi Perfil</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <AnimatedText delay={0.2} split>
            <h2 className="text-3xl font-bold text-white mb-2">
              Bienvenido, {user.firstName || user.name?.split(' ')[0] || 'Usuario'}!
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.4}>
            <p className="text-gray-300">
              Conecta con otros desarrolladores y expande tu red profesional
            </p>
          </AnimatedText>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/matches"
            className="card bg-gray-800/50 backdrop-blur-md border border-blue-500/20 hover:border-blue-400/40 hover:shadow-blue-500/20 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors border border-blue-500/30">
                <Search className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Encontrar Matches</h3>
                <p className="text-sm text-gray-400">Descubre desarrolladores con intereses similares</p>
              </div>
            </div>
          </Link>

          <Link
            to={`/profile/${user.id}`}
            className="card bg-gray-800/50 backdrop-blur-md border border-blue-500/20 hover:border-blue-400/40 hover:shadow-blue-500/20 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors border border-blue-500/30">
                <UserIcon className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Mi Perfil</h3>
                <p className="text-sm text-gray-400">Ver y editar tu información</p>
              </div>
            </div>
          </Link>

          <div className="card bg-gray-800/50 backdrop-blur-md border border-blue-500/20 hover:border-blue-400/40 hover:shadow-blue-500/20 hover:shadow-xl transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors border border-blue-500/30">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Mi Red</h3>
                <p className="text-sm text-gray-400">Gestiona tus conexiones</p>
              </div>
            </div>
          </div>
        </div>

        <AnimatedCard delay={0.6}>
          <div className="card bg-gray-800/50 backdrop-blur-md border border-blue-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Tu Perfil</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400">Nombre completo</p>
              <p className="text-lg font-medium text-white">
                {user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Usuario'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Correo</p>
              <p className="text-lg font-medium text-white">{user.email}</p>
            </div>
            {(user.role || user.profile) && (
              <div>
                <p className="text-sm text-gray-400 mb-2">Tipo y Nivel</p>
                <UserBadge role={user.role} level={user.level} />
              </div>
            )}
            <div>
              <p className="text-sm text-gray-400 mb-2">Preferencias</p>
              <div className="flex flex-wrap gap-2">
                {(user.preferences || user.tags || []).length > 0 ? (
                  (user.preferences || user.tags || []).map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30"
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No hay preferencias seleccionadas</p>
                )}
              </div>
            </div>
            {user.linkedinUrl && (
              <div>
                <p className="text-sm text-gray-400">LinkedIn</p>
                <a
                  href={user.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                >
                  Ver perfil de LinkedIn
                </a>
              </div>
            )}
          </div>
          </div>
        </AnimatedCard>
      </main>
      </div>
    </PageTransition>
  );
}
