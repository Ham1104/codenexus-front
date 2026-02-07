import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Función para verificar WebGL de forma robusta
function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || 
               canvas.getContext('experimental-webgl') ||
               canvas.getContext('webgl2') as WebGLRenderingContext | null;
    
    if (!gl) {
      return false;
    }
    
    // Verificar que el contexto funcione realmente
    const webglContext = gl as WebGLRenderingContext;
    const debugInfo = webglContext.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const vendor = webglContext.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
      const renderer = webglContext.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      
      // Si el renderer está deshabilitado, WebGL no está disponible
      if (renderer === 'Disabled' || vendor === 'Disabled') {
        return false;
      }
    }
    
    return true;
  } catch (e) {
    return false;
  }
}

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const [webglSupported, setWebglSupported] = useState(() => isWebGLSupported());

  // Verificar soporte de WebGL al montar
  useEffect(() => {
    if (!isWebGLSupported()) {
      setWebglSupported(false);
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current || !webglSupported) return;

    try {
      // Scene setup
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 5;

      // Verificar WebGL nuevamente antes de crear el renderer
      if (!isWebGLSupported()) {
        setWebglSupported(false);
        return;
      }

      let renderer: THREE.WebGLRenderer;
      try {
        // Suprimir errores de THREE.js temporalmente
        const originalError = console.error;
        console.error = () => {}; // Silenciar errores de THREE.js
        
        renderer = new THREE.WebGLRenderer({ 
          alpha: true,
          antialias: true,
          failIfMajorPerformanceCaveat: false,
          powerPreference: 'low-power'
        });
        
        // Restaurar console.error
        console.error = originalError;
        
        // Verificar que el renderer se creó correctamente
        if (!renderer || !renderer.domElement) {
          setWebglSupported(false);
          return;
        }
      } catch (error) {
        // Restaurar console.error en caso de error
        console.error = console.error || (() => {});
        setWebglSupported(false);
        return;
      }
      
      if (!renderer.domElement) {
        setWebglSupported(false);
        return;
      }

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0x0ea5e9, 1, 100);
      pointLight1.position.set(10, 10, 10);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0x7dd3fc, 0.5, 100);
      pointLight2.position.set(-10, -10, -10);
      scene.add(pointLight2);

      // Create particles
      const particleCount = 200;
      const particles = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 50;
        positions[i + 1] = (Math.random() - 0.5) * 50;
        positions[i + 2] = (Math.random() - 0.5) * 50;

        const color = new THREE.Color();
        color.setHSL(0.55 + Math.random() * 0.1, 0.8, 0.6);
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
      }

      particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
      });

      const particleSystem = new THREE.Points(particles, particleMaterial);
      scene.add(particleSystem);

      // Create floating geometric shapes
      const shapes: THREE.Mesh[] = [];
      const shapeCount = 15;

      for (let i = 0; i < shapeCount; i++) {
        const geometry = new THREE.IcosahedronGeometry(
          Math.random() * 0.5 + 0.3,
          Math.floor(Math.random() * 2)
        );
        const material = new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(0.55 + Math.random() * 0.1, 0.8, 0.6),
          wireframe: Math.random() > 0.5,
          transparent: true,
          opacity: 0.3,
          emissive: new THREE.Color().setHSL(0.55, 0.8, 0.3),
          emissiveIntensity: 0.3,
        });

        const shape = new THREE.Mesh(geometry, material);
        shape.position.set(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        );
        shape.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );
        scene.add(shape);
        shapes.push(shape);
      }

      // Animation loop
      const animate = () => {
        if (!rendererRef.current || !sceneRef.current) return;
        
        animationIdRef.current = requestAnimationFrame(animate);

        // Rotate particle system
        particleSystem.rotation.y += 0.001;
        particleSystem.rotation.x += 0.0005;

        // Animate shapes
        shapes.forEach((shape, i) => {
          shape.rotation.x += 0.005;
          shape.rotation.y += 0.005;
          shape.position.y += Math.sin(Date.now() * 0.001 + i) * 0.01;
        });

        // Animate lights
        const time = Date.now() * 0.001;
        pointLight1.position.x = Math.sin(time) * 10;
        pointLight1.position.y = Math.cos(time) * 10;
        pointLight2.position.x = Math.cos(time) * -10;
        pointLight2.position.y = Math.sin(time) * -10;

        renderer.render(scene, camera);
      };

      animate();

      // Handle resize
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize);
        if (animationIdRef.current) {
          cancelAnimationFrame(animationIdRef.current);
        }
        if (containerRef.current && renderer.domElement) {
          try {
            containerRef.current.removeChild(renderer.domElement);
          } catch (e) {
            // Ignore if already removed
          }
        }
        try {
          renderer.dispose();
          particles.dispose();
          particleMaterial.dispose();
          shapes.forEach(shape => {
            shape.geometry.dispose();
            if (Array.isArray(shape.material)) {
              shape.material.forEach(mat => mat.dispose());
            } else {
              shape.material.dispose();
            }
          });
        } catch (e) {
          // Ignore disposal errors
        }
      };
    } catch (error) {
      console.warn('Error initializing 3D background, disabling:', error);
      setWebglSupported(false);
    }
  }, [webglSupported]);

  // Si WebGL no está disponible, no renderizar nada
  if (!webglSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 opacity-20 pointer-events-none"
      style={{ background: 'transparent' }}
    />
  );
}
