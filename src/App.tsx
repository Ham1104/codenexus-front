import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import Register from './pages/Register';
import Login from './pages/Login';
import OTPVerification from './pages/OTPVerification';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Matches from './pages/Matches';
import { authService } from './services/api';
import type { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Función para cargar el usuario
  const loadUser = async () => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      try {
        const userData = await authService.getCurrentUser();
        setUser(userData);
      } catch (error) {
        console.error('Error al cargar usuario:', error);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('mock_user');
        localStorage.removeItem('current_user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    } else {
      // Intentar cargar usuario desde localStorage si existe
      const savedUser = localStorage.getItem('current_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          localStorage.removeItem('current_user');
        }
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();

    // Escuchar evento de autenticación
    const handleUserAuthenticated = (event: CustomEvent) => {
      const userData = event.detail;
      if (userData) {
        setUser(userData);
        localStorage.setItem('current_user', JSON.stringify(userData));
      }
    };

    // Escuchar evento de logout
    const handleUserLoggedOut = () => {
      setUser(null);
      localStorage.removeItem('current_user');
    };

    window.addEventListener('userAuthenticated', handleUserAuthenticated as EventListener);
    window.addEventListener('userLoggedOut', handleUserLoggedOut);

    return () => {
      window.removeEventListener('userAuthenticated', handleUserAuthenticated as EventListener);
      window.removeEventListener('userLoggedOut', handleUserLoggedOut);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
        <div className="relative">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-12 w-12 border-2 border-primary-400 opacity-20"></div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <PageTransition>
        <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={user ? <Navigate to="/dashboard" /> : <Register />} 
        />
        <Route 
          path="/verify-otp" 
          element={user ? <Navigate to="/dashboard" /> : <OTPVerification />} 
        />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/profile/:userId" 
          element={user ? <Profile /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/matches" 
          element={user ? <Matches user={user} /> : <Navigate to="/login" />} 
        />
        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
        </Routes>
      </PageTransition>
    </Router>
  );
}

function PageTransition({ children }: { children: React.ReactNode }): JSX.Element {
  const location = useLocation();

  useEffect(() => {
    gsap.fromTo(
      '.page-content',
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
      }
    );
  }, [location.pathname]);

  return <div className="page-content">{children}</div>;
}

export default App;
