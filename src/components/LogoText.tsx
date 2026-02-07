import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LogoTextProps {
  className?: string;
  animated?: boolean;
}

export default function LogoText({ className = '', animated = true }: LogoTextProps) {
  const codeRef = useRef<HTMLSpanElement>(null);
  const nexusRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animated || !codeRef.current || !nexusRef.current) return;

    const code = codeRef.current;
    const nexus = nexusRef.current;

    // Animación de entrada
    gsap.fromTo(
      code,
      {
        opacity: 0,
        x: -50,
        scale: 0.8,
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
      }
    );

    gsap.fromTo(
      nexus,
      {
        opacity: 0,
        x: 50,
        scale: 0.8,
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      }
    );

    // Efecto de parpadeo sutil en el texto (ya manejado por CSS animation)
  }, [animated]);

  return (
    <div ref={containerRef} className={`flex items-center ${className}`}>
      <span
        ref={codeRef}
        className="text-4xl font-bold text-gray-300 relative"
        style={{
          WebkitTextStroke: '2px white',
          textShadow: '0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.5), 0 0 30px rgba(255, 255, 255, 0.3)',
          filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.6))',
        }}
      >
        Code
      </span>
      <span
        ref={nexusRef}
        className="text-4xl font-bold text-blue-500 ml-2 relative"
        style={{
          WebkitTextStroke: '2px white',
          textShadow: '0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.5), 0 0 30px rgba(59, 130, 246, 0.4)',
          filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.6))',
        }}
      >
        Nexus
      </span>
    </div>
  );
}
