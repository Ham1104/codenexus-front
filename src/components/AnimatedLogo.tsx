import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedLogoProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

export default function AnimatedLogo({ 
  className = '', 
  size = 'medium',
  animated = true 
}: AnimatedLogoProps) {
  const logoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    small: 'w-24 h-24',
    medium: 'w-32 h-32',
    large: 'w-48 h-48'
  };

  useEffect(() => {
    if (!logoRef.current || !animated) return;

    const logo = logoRef.current;
    const glow = glowRef.current;
    const imgElement = logo.querySelector('img');

    // Forzar rotación a 0 en todos los elementos antes de cualquier animación
    gsap.set(logo, { rotation: 0, transform: 'rotate(0deg)' });
    if (imgElement) {
      gsap.set(imgElement, { rotation: 0, transform: 'rotate(0deg)' });
    }

    // Animación inicial - SOLO OPACIDAD - SIN ESCALA NI ROTACIÓN
    // Usar ease simple para evitar cualquier efecto de rotación
    gsap.fromTo(
      logo,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        onUpdate: function() {
          // Forzar rotación a 0 en cada frame y también la imagen
          gsap.set(logo, { rotation: 0, transform: 'rotate(0deg) scale(1)' });
          if (imgElement) {
            gsap.set(imgElement, { rotation: 0, transform: 'rotate(0deg) scale(1)' });
          }
        },
        onComplete: function() {
          // Asegurar rotación 0 al completar
          gsap.set(logo, { rotation: 0, transform: 'rotate(0deg) scale(1)' });
          if (imgElement) {
            gsap.set(imgElement, { rotation: 0, transform: 'rotate(0deg) scale(1)' });
          }
        }
      }
    );

    // Animación del glow pulsante (zoom in/out) alrededor del logo - SOLO EL GLOW
    if (glow) {
      gsap.to(glow, {
        scale: 1.5,
        opacity: 0.3,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }
  }, [animated]);

  useEffect(() => {
    if (!logoRef.current || !isHovered) return;

    const logo = logoRef.current;
    const glow = glowRef.current;
    const imgElement = logo.querySelector('img');
    
    // Forzar rotación a 0 antes de animar
    gsap.set(logo, { rotation: 0, transform: 'rotate(0deg)' });
    if (imgElement) {
      gsap.set(imgElement, { rotation: 0, transform: 'rotate(0deg)' });
    }
    
    // NO animar el logo en hover, solo el glow
    // gsap.to(logo, {
    //   scale: 1.05,
    //   duration: 0.3,
    //   ease: 'power2.out',
    //   onUpdate: function() {
    //     gsap.set(logo, { rotation: 0, transform: 'rotate(0deg)' });
    //     if (imgElement) {
    //       gsap.set(imgElement, { rotation: 0, transform: 'rotate(0deg)' });
    //     }
    //   }
    // });

    if (glow) {
      gsap.to(glow, {
        scale: 1.3,
        opacity: 0.9,
        duration: 0.3,
        ease: 'power2.out',
      });
    }

    return () => {
      // Asegurar que el logo no rote al salir del hover
      gsap.set(logo, { rotation: 0, transform: 'rotate(0deg) scale(1)' });
      if (imgElement) {
        gsap.set(imgElement, { rotation: 0, transform: 'rotate(0deg) scale(1)' });
      }
      
      if (glow) {
        gsap.to(glow, {
          scale: 1,
          opacity: 0.3,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    };
  }, [isHovered]);

  return (
    <div
      ref={logoRef}
      className={`relative ${sizeClasses[size]} ${className}`}
      style={{ 
        transform: 'rotate(0deg) !important',
        WebkitTransform: 'rotate(0deg) !important',
        animation: 'none !important',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect principal - palpitante con zoom in/out y parpadeo sutil */}
      <div
        ref={glowRef}
        className="absolute inset-0 rounded-full opacity-20 blur-2xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, rgba(59, 130, 246, 0.3) 30%, transparent 60%)',
          transform: 'scale(1)',
          transformOrigin: 'center',
        }}
      />
      
      {/* Logo container - SIN ROTACIÓN - SIN círculo */}
      <div 
        className="relative w-full h-full flex items-center justify-center z-10"
        style={{ 
          transform: 'rotate(0deg) !important',
          willChange: 'auto',
        }}
      >
        <img
          src="/logo.png"
          alt="CodeNexus"
          className="w-full h-full object-contain relative z-10"
          style={{
            filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.5))',
            transform: 'rotate(0deg) !important',
            WebkitTransform: 'rotate(0deg) !important',
            WebkitFilter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.5))',
            willChange: 'auto',
            animation: 'none !important',
          }}
        />
      </div>

      {/* Particle effects on hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${20 + i * 10}%`,
                animation: `float-${i} 2s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
