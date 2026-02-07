import { useRef, useEffect, InputHTMLAttributes } from 'react';
import { gsap } from 'gsap';

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function AnimatedInput({
  label,
  error,
  className = '',
  ...props
}: AnimatedInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inputRef.current || !containerRef.current) return;

    const input = inputRef.current;
    const container = containerRef.current;

    const handleFocus = () => {
      gsap.to(container, {
        scale: 1.02,
        duration: 0.2,
        ease: 'power2.out',
      });
      gsap.to(input, {
        borderColor: '#0ea5e9',
        duration: 0.2,
      });
    };

    const handleBlur = () => {
      gsap.to(container, {
        scale: 1,
        duration: 0.2,
        ease: 'power2.out',
      });
      if (!error) {
        gsap.to(input, {
          borderColor: '#d1d5db',
          duration: 0.2,
        });
      }
    };

    input.addEventListener('focus', handleFocus);
    input.addEventListener('blur', handleBlur);

    // Initial animation
    gsap.fromTo(
      container,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
      }
    );

    return () => {
      input.removeEventListener('focus', handleFocus);
      input.removeEventListener('blur', handleBlur);
    };
  }, [error]);

  return (
    <div ref={containerRef} className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        ref={inputRef}
        className={`input-field ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 animate-pulse">{error}</p>
      )}
    </div>
  );
}
