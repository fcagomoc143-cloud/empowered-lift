import { FC, useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

interface ThreeDEmpowerLiftBraProps {
  leftLift: number;
  rightLift: number;
  onLiftChange: (left: number, right: number) => void;
  isAdjusting: boolean;
  className?: string;
}

const ThreeDEmpowerLiftBra: FC<ThreeDEmpowerLiftBraProps> = ({
  leftLift,
  rightLift,
  onLiftChange,
  isAdjusting,
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const braGroupRef = useRef<THREE.Group | null>(null);
  const magneticFieldRef = useRef<THREE.Points | null>(null);
  const animationRef = useRef<number | null>(null);
  
  const [isInitialized, setIsInitialized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragTarget, setDragTarget] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize THREE.js scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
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
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    camera.position.set(0, 0, 8);
    camera.lookAt(0, 0, 0);

    // Create bra group
    const braGroup = new THREE.Group();
    
    // Create left cup with metallic material
    const leftCupGeometry = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI);
    const leftCupMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ff69b4'),
      metalness: 0.8,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.9
    });
    const leftCup = new THREE.Mesh(leftCupGeometry, leftCupMaterial);
    leftCup.position.set(-1.5, 0, 0);
    leftCup.rotation.z = Math.PI;
    leftCup.castShadow = true;
    leftCup.receiveShadow = true;
    leftCup.userData = { type: 'leftCup' };
    braGroup.add(leftCup);

    // Create right cup
    const rightCupGeometry = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI);
    const rightCupMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ff69b4'),
      metalness: 0.8,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.9
    });
    const rightCup = new THREE.Mesh(rightCupGeometry, rightCupMaterial);
    rightCup.position.set(1.5, 0, 0);
    rightCup.rotation.z = Math.PI;
    rightCup.castShadow = true;
    rightCup.receiveShadow = true;
    rightCup.userData = { type: 'rightCup' };
    braGroup.add(rightCup);

    // Create connecting band
    const bandGeometry = new THREE.CylinderGeometry(0.1, 0.1, 2.5, 16);
    const bandMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#9932cc'),
      metalness: 0.9,
      roughness: 0.1
    });
    const band = new THREE.Mesh(bandGeometry, bandMaterial);
    band.rotation.z = Math.PI / 2;
    band.position.set(0, -0.8, 0);
    braGroup.add(band);

    // Create magnetic field visualization
    const fieldParticleCount = 1000;
    const fieldPositions = new Float32Array(fieldParticleCount * 3);
    const fieldColors = new Float32Array(fieldParticleCount * 3);
    
    for (let i = 0; i < fieldParticleCount * 3; i += 3) {
      // Create magnetic field lines around bra
      const angle = (i / 3) * 0.1;
      const radius = 2 + Math.sin(angle * 5) * 0.5;
      const height = Math.sin(angle * 3) * 0.5;
      
      fieldPositions[i] = Math.cos(angle) * radius;
      fieldPositions[i + 1] = height;
      fieldPositions[i + 2] = Math.sin(angle) * radius;
      
      // Magnetic field colors (blue to red)
      const intensity = Math.sin(angle * 2) * 0.5 + 0.5;
      fieldColors[i] = intensity; // Red
      fieldColors[i + 1] = 0.3; // Green
      fieldColors[i + 2] = 1 - intensity; // Blue
    }

    const fieldGeometry = new THREE.BufferGeometry();
    fieldGeometry.setAttribute('position', new THREE.BufferAttribute(fieldPositions, 3));
    fieldGeometry.setAttribute('color', new THREE.BufferAttribute(fieldColors, 3));

    const fieldMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const magneticField = new THREE.Points(fieldGeometry, fieldMaterial);
    scene.add(magneticField);

    scene.add(braGroup);

    // Add luxury lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const spotLight1 = new THREE.SpotLight(0xff69b4, 2, 10, Math.PI / 6, 0.3);
    spotLight1.position.set(-3, 3, 5);
    spotLight1.target = leftCup;
    spotLight1.castShadow = true;
    scene.add(spotLight1);

    const spotLight2 = new THREE.SpotLight(0x9932cc, 2, 10, Math.PI / 6, 0.3);
    spotLight2.position.set(3, 3, 5);
    spotLight2.target = rightCup;
    spotLight2.castShadow = true;
    scene.add(spotLight2);

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    braGroupRef.current = braGroup;
    magneticFieldRef.current = magneticField;

    // Add canvas
    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'grab';
    containerRef.current.appendChild(canvas);

    setIsInitialized(true);

    // Mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseMove = (event: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging && dragTarget) {
        const liftChange = mouse.y * 50;
        if (dragTarget === 'left') {
          onLiftChange(Math.max(0, Math.min(100, leftLift + liftChange)), rightLift);
        } else {
          onLiftChange(leftLift, Math.max(0, Math.min(100, rightLift + liftChange)));
        }
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      if (!sceneRef.current || !cameraRef.current || !braGroupRef.current) return;
      
      const rect = containerRef.current!.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, cameraRef.current);
      const intersects = raycaster.intersectObjects(braGroupRef.current.children);

      if (intersects.length > 0) {
        const object = intersects[0].object;
        if (object.userData.type === 'leftCup') {
          setDragTarget('left');
          setIsDragging(true);
          canvas.style.cursor = 'grabbing';
        } else if (object.userData.type === 'rightCup') {
          setDragTarget('right');
          setIsDragging(true);
          canvas.style.cursor = 'grabbing';
        }
      }
    };

    const onMouseUp = () => {
      setIsDragging(false);
      setDragTarget(null);
      canvas.style.cursor = 'grab';
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mouseup', onMouseUp);

    // Animation loop
    const animate = () => {
      if (!sceneRef.current || !rendererRef.current || !cameraRef.current || !braGroupRef.current || !magneticFieldRef.current) return;

      const time = Date.now() * 0.001;

      // Gentle floating animation
      braGroupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
      braGroupRef.current.rotation.y = Math.sin(time * 0.3) * 0.05;

      // Magnetic field animation
      magneticFieldRef.current.rotation.y += 0.005;
      
      // Update cup positions based on lift levels
      const leftCup = braGroupRef.current.children[0] as THREE.Mesh;
      const rightCup = braGroupRef.current.children[1] as THREE.Mesh;
      
      if (leftCup && leftCup.material) {
        leftCup.position.y = (leftLift / 100) * 0.5 - 0.2;
        (leftCup.material as THREE.MeshPhysicalMaterial).emissive.setHSL(0.8, 0.5, leftLift / 200);
      }
      
      if (rightCup && rightCup.material) {
        rightCup.position.y = (rightLift / 100) * 0.5 - 0.2;
        (rightCup.material as THREE.MeshPhysicalMaterial).emissive.setHSL(0.8, 0.5, rightLift / 200);
      }

      // Camera gentle orbit
      if (!isDragging) {
        cameraRef.current.position.x = Math.sin(time * 0.1) * 0.5;
        cameraRef.current.position.y = Math.cos(time * 0.15) * 0.3;
        cameraRef.current.lookAt(0, 0, 0);
      }

      rendererRef.current.render(sceneRef.current, cameraRef.current);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mouseup', onMouseUp);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      if (containerRef.current && canvas) {
        containerRef.current.removeChild(canvas);
      }
      
      renderer.dispose();
      scene.clear();
    };
  }, []);

  // Update lift values effect
  useEffect(() => {
    if (!braGroupRef.current) return;
    
    const leftCup = braGroupRef.current.children[0];
    const rightCup = braGroupRef.current.children[1];
    
    // Animate to new positions
    if (leftCup) {
      leftCup.position.y = (leftLift / 100) * 0.5 - 0.2;
    }
    if (rightCup) {
      rightCup.position.y = (rightLift / 100) * 0.5 - 0.2;
    }
  }, [leftLift, rightLift]);

  return (
    <div className={`relative ${className}`}>
      <div 
        ref={containerRef}
        className="w-full h-96 relative overflow-hidden rounded-lg bg-gradient-to-br from-purple-900/20 to-pink-900/20"
        style={{ perspective: '1000px' }}
      />
      
      {/* 3D Control Overlay */}
      <motion.div
        className="absolute bottom-4 left-4 right-4 flex justify-between items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isInitialized ? 1 : 0, y: isInitialized ? 0 : 20 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
          <div className="text-sm font-medium">Left: {leftLift}%</div>
          <div className="text-xs text-gray-300">Drag cup to adjust</div>
        </div>
        
        <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
          <div className="text-sm font-medium">Right: {rightLift}%</div>
          <div className="text-xs text-gray-300">Interactive 3D control</div>
        </div>
      </motion.div>

      {/* Magnetic Field Strength Indicator */}
      <motion.div
        className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-bold shadow-2xl"
        animate={{
          scale: [1, 1.05, 1],
          boxShadow: [
            "0 0 20px rgba(147, 51, 234, 0.5)",
            "0 0 30px rgba(147, 51, 234, 0.8)",
            "0 0 20px rgba(147, 51, 234, 0.5)"
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        Magnetic Field: {Math.round((leftLift + rightLift) / 2)}%
      </motion.div>
    </div>
  );
};

export default ThreeDEmpowerLiftBra;