import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, TrendingUp } from 'lucide-react';
import { gsap } from 'gsap';
import { userService } from '../services/api';
import ThreeBackground from '../components/ThreeBackground';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import PageTransition from '../components/PageTransition';
import UserBadge from '../components/UserBadge';
import type { User, Match } from '../types';

interface MatchesProps {
  user: User;
}

export default function Matches({ user }: MatchesProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const matchesGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    userService.getMatches(user.id)
      .then(setMatches)
      .catch((err) => {
        setError(err.response?.data?.message || 'Error al cargar los matches');
      })
      .finally(() => setLoading(false));
  }, [user.id]);

  useEffect(() => {
    if (matches.length > 0 && matchesGridRef.current) {
      const cards = matchesGridRef.current.querySelectorAll('a');
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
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
  }, [matches]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-50 relative overflow-hidden">
        <ThreeBackground />
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Volver</span>
            </Link>
            <h1 className="text-2xl font-bold text-primary-600">DevNetwork</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <AnimatedText delay={0.2} split>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Tus Matches
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.4}>
            <p className="text-gray-600">
              Desarrolladores con intereses similares a los tuyos
            </p>
          </AnimatedText>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {matches.length === 0 ? (
          <AnimatedCard delay={0.3}>
            <div className="card text-center py-12">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No hay matches aún
              </h3>
              <p className="text-gray-600">
                Asegúrate de tener tags de interés en tu perfil para encontrar desarrolladores similares
              </p>
            </div>
          </AnimatedCard>
        ) : (
          <div ref={matchesGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match, index) => (
              <Link
                key={match.user.id}
                to={`/profile/${match.user.id}`}
                className="card hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  gsap.to(e.currentTarget, {
                    y: -5,
                    duration: 0.3,
                    ease: 'power2.out',
                  });
                }}
                onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  gsap.to(e.currentTarget, {
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out',
                  });
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {match.user.name || `${match.user.firstName || ''} ${match.user.lastName || ''}`.trim() || 'Usuario'}
                    </h3>
                    {match.user.role && (
                      <UserBadge role={match.user.role} level={match.user.level} />
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Match Score: {Math.round(match.matchScore)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all"
                      style={{ width: `${match.matchScore}%` }}
                    ></div>
                  </div>
                </div>

                {match.commonTags.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Tags en común:</p>
                    <div className="flex flex-wrap gap-2">
                      {match.commonTags.slice(0, 5).map((tag) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary-100 text-primary-800 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                      {match.commonTags.length > 5 && (
                        <span className="px-2 py-1 text-gray-600 text-xs">
                          +{match.commonTags.length - 5} más
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {match.user.linkedinData?.headline && (
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {match.user.linkedinData.headline}
                  </p>
                )}

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-primary-600 font-medium">
                    Ver perfil completo →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      </div>
    </PageTransition>
  );
}
