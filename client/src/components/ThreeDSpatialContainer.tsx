import { FC, useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

interface ThreeDSpatialContainerProps {
  children: React.ReactNode;
  className?: string;
}

const ThreeDSpatialContainer: FC<ThreeDSpatialContainerProps> = ({
  children,
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particleSystemRef = useRef<THREE.Points | null>(null);
  const animationRef = useRef<number | null>(null);
  
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize THREE.js scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0); // Transparent background
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Position camera for optimal viewing
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    // Create magical particle system
    const particleCount = 2000;
    const particles = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      // Spread particles in a cosmic sphere
      const radius = Math.random() * 50 + 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      particles[i] = radius * Math.sin(phi) * Math.cos(theta);
      particles[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particles[i + 2] = radius * Math.cos(phi);
      
      // Rainbow cosmic colors
      const hue = Math.random();
      const color = new THREE.Color().setHSL(hue, 0.8, 0.6);
      particleColors[i] = color.r;
      particleColors[i + 1] = color.g;
      particleColors[i + 2] = color.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particles, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Add ambient cosmic lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    // Add directional light for depth
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Add point lights for magical effect
    const pointLight1 = new THREE.PointLight(0xff69b4, 1, 100);
    pointLight1.position.set(10, 0, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x9932cc, 1, 100);
    pointLight2.position.set(-10, 0, 10);
    scene.add(pointLight2);

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    particleSystemRef.current = particleSystem;

    // Add canvas to container
    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    containerRef.current.appendChild(canvas);

    setIsInitialized(true);

    // Animation loop
    const animate = () => {
      if (!sceneRef.current || !rendererRef.current || !cameraRef.current || !particleSystemRef.current) return;

      // Rotate particle system slowly
      particleSystemRef.current.rotation.y += 0.001;
      particleSystemRef.current.rotation.x += 0.0005;

      // Gentle camera sway
      const time = Date.now() * 0.0001;
      cameraRef.current.position.x = Math.sin(time) * 0.5;
      cameraRef.current.position.y = Math.cos(time * 0.7) * 0.3;
      cameraRef.current.lookAt(0, 0, 0);

      // Animate point lights
      pointLight1.position.x = Math.sin(time * 2) * 15;
      pointLight1.position.z = Math.cos(time * 2) * 15 + 10;
      
      pointLight2.position.x = Math.cos(time * 1.5) * 15;
      pointLight2.position.z = Math.sin(time * 1.5) * 15 + 10;

      rendererRef.current.render(sceneRef.current, cameraRef.current);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative ${className}`}
      style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      {/* 3D Content Layer */}
      <motion.div
        className="relative z-10"
        style={{
          transformStyle: 'preserve-3d'
        }}
        initial={{ opacity: 0, z: -100 }}
        animate={{ 
          opacity: isInitialized ? 1 : 0,
          z: isInitialized ? 0 : -100
        }}
        transition={{ 
          duration: 2,
          ease: "easeOut"
        }}
      >
        {children}
      </motion.div>

      {/* Ambient Glow Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(255, 105, 180, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(153, 50, 204, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 20%, rgba(255, 215, 0, 0.05) 0%, transparent 50%)
          `
        }}
      />
    </div>
  );
};

export default ThreeDSpatialContainer;