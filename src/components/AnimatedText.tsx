import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';

interface AnimatedTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  split?: boolean;
  duration?: number;
}

export default function AnimatedText({ 
  children, 
  delay = 0, 
  className = '', 
  split = false,
  duration = 1 
}: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    if (split && typeof children === 'string') {
      const words = children.split(' ');
      textRef.current.innerHTML = words
        .map((word, i) => `<span style="display: inline-block; opacity: 0; transform: translateY(20px);">${word}</span>`)
        .join(' ');

      const spans = textRef.current.querySelectorAll('span');
      gsap.to(spans, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        delay,
        ease: 'back.out(1.7)',
      });
    } else {
      gsap.fromTo(
        textRef.current,
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration,
          delay,
          ease: 'power3.out',
        }
      );
    }
  }, [children, delay, split, duration]);

  return (
    <div ref={textRef} className={className}>
      {!split && children}
    </div>
  );
}
