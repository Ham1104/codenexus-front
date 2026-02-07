import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Linkedin, Mail, Calendar } from 'lucide-react';
import { gsap } from 'gsap';
import { userService } from '../services/api';
import ThreeBackground from '../components/ThreeBackground';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import PageTransition from '../components/PageTransition';
import UserBadge from '../components/UserBadge';
import type { User } from '../types';

export default function Profile() {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (userId) {
      userService.getProfile(userId)
        .then(setUser)
        .catch((err) => {
          setError(err.response?.data?.message || 'Error al cargar el perfil');
        })
        .finally(() => setLoading(false));
    }
  }, [userId]);

  useEffect(() => {
    if (user && contentRef.current) {
      const cards = contentRef.current.querySelectorAll('.card');
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 30,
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
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Usuario no encontrado'}</p>
          <Link to="/dashboard" className="btn-primary">
            Volver al Dashboard
          </Link>
        </div>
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

      <main ref={contentRef} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {user.firstName} {user.lastName}
              </h2>
              <UserBadge role={user.role} level={user.level} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Mail className="w-5 h-5" />
                <span className="font-medium">Correo</span>
              </div>
              <p className="text-gray-900">{user.email}</p>
            </div>

            {user.linkedinUrl && (
              <div>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Linkedin className="w-5 h-5" />
                  <span className="font-medium">LinkedIn</span>
                </div>
                <a
                  href={user.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Ver perfil
                </a>
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Miembro desde</span>
              </div>
              <p className="text-gray-900">
                {new Date(user.createdAt).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>

        {user.linkedinData && (
          <div className="card mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Información de LinkedIn
            </h3>
            {user.linkedinData.headline && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-1">Título</p>
                <p className="text-gray-900">{user.linkedinData.headline}</p>
              </div>
            )}
            {user.linkedinData.summary && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-1">Resumen</p>
                <p className="text-gray-900">{user.linkedinData.summary}</p>
              </div>
            )}
            {user.linkedinData.experience && user.linkedinData.experience.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Experiencia</p>
                <div className="space-y-2">
                  {user.linkedinData.experience.map((exp, index) => (
                    <div key={index} className="border-l-2 border-primary-200 pl-4">
                      <p className="font-medium text-gray-900">{exp.title}</p>
                      <p className="text-gray-600">{exp.company}</p>
                      {exp.duration && (
                        <p className="text-sm text-gray-500">{exp.duration}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Tags de Interés
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.tags.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
          {user.linkedinData?.skills && user.linkedinData.skills.length > 0 && (
            <div className="mt-6">
              <p className="text-sm text-gray-600 mb-2">Habilidades de LinkedIn</p>
              <div className="flex flex-wrap gap-2">
                {user.linkedinData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      </div>
    </PageTransition>
  );
}
