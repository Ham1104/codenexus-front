import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

// Verificar WebGL
function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || 
               canvas.getContext('experimental-webgl') ||
               canvas.getContext('webgl2') as WebGLRenderingContext | null;
    
    if (!gl) return false;
    
    const webglContext = gl as WebGLRenderingContext;
    const debugInfo = webglContext.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const vendor = webglContext.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
      const renderer = webglContext.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      if (renderer === 'Disabled' || vendor === 'Disabled') return false;
    }
    
    return true;
  } catch (e) {
    return false;
  }
}

export default function LogoParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported] = useState(() => isWebGLSupported());

  useEffect(() => {
    if (!containerRef.current || !webglSupported) return;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 5;

      let renderer: THREE.WebGLRenderer;
      try {
        const originalError = console.error;
        console.error = () => {};
        
        renderer = new THREE.WebGLRenderer({ 
          alpha: true,
          antialias: true,
          failIfMajorPerformanceCaveat: false,
          powerPreference: 'low-power'
        });
        
        console.error = originalError;
        
        if (!renderer || !renderer.domElement) {
          return;
        }
      } catch (error) {
        return;
      }

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);

      // Crear partículas que representan los nodos del logo
      const particleCount = 50;
      const particles = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);

      // Colores del logo: azul eléctrico y plata metálico
      const blueColor = new THREE.Color(0x3b82f6); // Azul eléctrico
      const silverColor = new THREE.Color(0xc0c0c0); // Plata

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Posiciones en forma de red/nodos
        const radius = 3 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = radius * Math.cos(phi);

        // Colores alternando entre azul y plata
        const color = i % 3 === 0 ? blueColor : silverColor;
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;

        sizes[i] = 0.05 + Math.random() * 0.1;
      }

      particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      particles.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

      // Material con glow effect
      const particleMaterial = new THREE.PointsMaterial({
        size: 0.15,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      });

      const particleSystem = new THREE.Points(particles, particleMaterial);
      scene.add(particleSystem);

      // Esfera central brillante (como el núcleo del logo)
      const coreGeometry = new THREE.SphereGeometry(0.3, 32, 32);
      const coreMaterial = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        emissive: 0x3b82f6,
        emissiveIntensity: 2,
        metalness: 0.8,
        roughness: 0.2,
      });
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      scene.add(core);

      // Anillos metálicos (como las bandas del logo)
      const ringGeometry = new THREE.TorusGeometry(1, 0.05, 16, 100);
      const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0xc0c0c0,
        metalness: 1,
        roughness: 0.1,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.3,
      });

      const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
      ring1.rotation.x = Math.PI / 4;
      scene.add(ring1);

      const ring2 = new THREE.Mesh(ringGeometry, ringMaterial);
      ring2.rotation.y = Math.PI / 4;
      scene.add(ring2);

      // Luces
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0x3b82f6, 2, 100);
      pointLight1.position.set(5, 5, 5);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0x3b82f6, 1, 100);
      pointLight2.position.set(-5, -5, -5);
      scene.add(pointLight2);

      // Animación con GSAP
      const tl = gsap.timeline({ repeat: -1 });
      
      tl.to({}, {
        duration: 4,
        onUpdate: () => {
          const progress = tl.progress();
          ring1.rotation.z = progress * Math.PI * 2;
          ring2.rotation.x = progress * Math.PI * 2;
          core.rotation.y = progress * Math.PI * 2;
        }
      });

      // Animation loop
      const animate = () => {
        requestAnimationFrame(animate);

        // Rotar partículas
        particleSystem.rotation.y += 0.001;
        particleSystem.rotation.x += 0.0005;

        // Animar partículas individuales
        const positions = particleSystem.geometry.attributes.position.array as Float32Array;
        const time = Date.now() * 0.001;
        
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          positions[i3 + 1] += Math.sin(time + i) * 0.01;
        }
        
        particleSystem.geometry.attributes.position.needsUpdate = true;

        // Animar luces
        pointLight1.position.x = Math.sin(time) * 5;
        pointLight1.position.y = Math.cos(time) * 5;
        pointLight2.position.x = Math.cos(time) * -5;
        pointLight2.position.y = Math.sin(time) * -5;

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
        if (containerRef.current && renderer.domElement) {
          try {
            containerRef.current.removeChild(renderer.domElement);
          } catch (e) {}
        }
        try {
          renderer.dispose();
          particles.dispose();
          particleMaterial.dispose();
          coreGeometry.dispose();
          coreMaterial.dispose();
          ringGeometry.dispose();
          ringMaterial.dispose();
        } catch (e) {}
      };
    } catch (error) {
      console.warn('Error initializing logo particles:', error);
    }
  }, [webglSupported]);

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 opacity-30 pointer-events-none"
      style={{ background: 'transparent' }}
    />
  );
}
