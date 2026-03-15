import { FC, useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Heart, Footprints, Moon, Zap } from "lucide-react";

interface HealthDataType {
  current: number;
  goal: number;
  unit: string;
}

interface ThreeDHealthRingsProps {
  stepsData: HealthDataType;
  heartRateData: HealthDataType;
  sleepData: { hours: number; quality: string };
  className?: string;
}

const ThreeDHealthRings: FC<ThreeDHealthRingsProps> = ({
  stepsData,
  heartRateData,
  sleepData,
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const ringsGroupRef = useRef<THREE.Group | null>(null);
  const gemsGroupRef = useRef<THREE.Group | null>(null);
  const animationRef = useRef<number | null>(null);
  
  const [isInitialized, setIsInitialized] = useState(false);
  const [hoveredRing, setHoveredRing] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize THREE.js scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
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
    
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    // Create groups for organization
    const ringsGroup = new THREE.Group();
    const gemsGroup = new THREE.Group();

    // Health data calculations
    const stepsProgress = stepsData.current / stepsData.goal;
    const heartRateNormalized = heartRateData.current / 120; // Normalize to 0-1
    const sleepProgress = sleepData.hours / 8; // Assuming 8 hours is optimal

    // Create Steps Ring (Outer - Blue)
    const stepsRingGeometry = new THREE.RingGeometry(3.5, 4, 64);
    const stepsRingMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#3B82F6'),
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide
    });
    const stepsRing = new THREE.Mesh(stepsRingGeometry, stepsRingMaterial);
    stepsRing.userData = { type: 'steps', progress: stepsProgress };
    ringsGroup.add(stepsRing);

    // Create Heart Rate Ring (Middle - Red)
    const heartRingGeometry = new THREE.RingGeometry(2.5, 3, 64);
    const heartRingMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#EF4444'),
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide
    });
    const heartRing = new THREE.Mesh(heartRingGeometry, heartRingMaterial);
    heartRing.userData = { type: 'heart', progress: heartRateNormalized };
    ringsGroup.add(heartRing);

    // Create Sleep Ring (Inner - Purple)
    const sleepRingGeometry = new THREE.RingGeometry(1.5, 2, 64);
    const sleepRingMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8B5CF6'),
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide
    });
    const sleepRing = new THREE.Mesh(sleepRingGeometry, sleepRingMaterial);
    sleepRing.userData = { type: 'sleep', progress: sleepProgress };
    ringsGroup.add(sleepRing);

    // Create floating gems for each health metric
    const createGem = (color: string, position: THREE.Vector3, size: number = 0.15) => {
      const gemGeometry = new THREE.OctahedronGeometry(size);
      const gemMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(color),
        metalness: 0.1,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: 0.9,
        thickness: 0.5,
        ior: 2.4 // Diamond-like refraction
      });
      const gem = new THREE.Mesh(gemGeometry, gemMaterial);
      gem.position.copy(position);
      gem.castShadow = true;
      return gem;
    };

    // Steps gems (multiple small gems orbiting)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 3.75;
      const position = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        Math.random() * 0.5 - 0.25
      );
      const gem = createGem('#3B82F6', position, 0.1);
      gem.userData = { type: 'stepsGem', angle: angle, radius: radius };
      gemsGroup.add(gem);
    }

    // Heart rate gems (pulsing gems)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const radius = 2.75;
      const position = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        Math.random() * 0.3 - 0.15
      );
      const gem = createGem('#EF4444', position, 0.12);
      gem.userData = { type: 'heartGem', angle: angle, radius: radius, pulsePhase: i };
      gemsGroup.add(gem);
    }

    // Sleep gems (dreamy floating gems)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const radius = 1.75;
      const position = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        Math.random() * 0.4 - 0.2
      );
      const gem = createGem('#8B5CF6', position, 0.14);
      gem.userData = { type: 'sleepGem', angle: angle, radius: radius, floatPhase: i };
      gemsGroup.add(gem);
    }

    // Central energy core
    const coreGeometry = new THREE.SphereGeometry(0.5, 32, 16);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFD700'),
      metalness: 0.2,
      roughness: 0.1,
      emissive: new THREE.Color('#FFD700'),
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.9
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    core.userData = { type: 'core' };
    gemsGroup.add(core);

    scene.add(ringsGroup);
    scene.add(gemsGroup);

    // Luxury lighting setup
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    // Rim lighting for dramatic effect
    const rimLight1 = new THREE.DirectionalLight(0x3B82F6, 1);
    rimLight1.position.set(5, 5, 5);
    scene.add(rimLight1);

    const rimLight2 = new THREE.DirectionalLight(0xEF4444, 1);
    rimLight2.position.set(-5, 5, 5);
    scene.add(rimLight2);

    const rimLight3 = new THREE.DirectionalLight(0x8B5CF6, 1);
    rimLight3.position.set(0, -5, 5);
    scene.add(rimLight3);

    // Spotlight on center
    const spotLight = new THREE.SpotLight(0xFFD700, 2, 10, Math.PI / 8, 0.2);
    spotLight.position.set(0, 0, 8);
    spotLight.target = core;
    scene.add(spotLight);

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    ringsGroupRef.current = ringsGroup;
    gemsGroupRef.current = gemsGroup;

    // Add canvas
    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'pointer';
    containerRef.current.appendChild(canvas);

    setIsInitialized(true);

    // Mouse interaction for hover effects
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseMove = (event: MouseEvent) => {
      if (!containerRef.current || !cameraRef.current || !ringsGroupRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, cameraRef.current);
      const intersects = raycaster.intersectObjects(ringsGroupRef.current.children);

      if (intersects.length > 0) {
        const ringType = intersects[0].object.userData.type;
        setHoveredRing(ringType);
      } else {
        setHoveredRing(null);
      }
    };

    canvas.addEventListener('mousemove', onMouseMove);

    // Animation loop
    const animate = () => {
      if (!sceneRef.current || !rendererRef.current || !cameraRef.current || !ringsGroupRef.current || !gemsGroupRef.current) return;

      const time = Date.now() * 0.001;

      // Rotate rings at different speeds
      ringsGroupRef.current.children.forEach((ring, index) => {
        ring.rotation.z += (index + 1) * 0.002;
        
        // Hover effect
        if (hoveredRing === ring.userData.type) {
          ring.scale.setScalar(1.1);
          (ring.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.2;
        } else {
          ring.scale.setScalar(1);
          (ring.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0;
        }
      });

      // Animate gems
      gemsGroupRef.current.children.forEach((child) => {
        const userData = child.userData;
        
        if (userData.type === 'stepsGem') {
          // Orbital motion for steps gems
          userData.angle += 0.01;
          child.position.x = Math.cos(userData.angle) * userData.radius;
          child.position.y = Math.sin(userData.angle) * userData.radius;
          child.rotation.x += 0.02;
          child.rotation.y += 0.03;
        } else if (userData.type === 'heartGem') {
          // Pulsing motion for heart gems
          const pulseSpeed = 2;
          const pulse = Math.sin(time * pulseSpeed + userData.pulsePhase) * 0.5 + 0.5;
          child.scale.setScalar(0.8 + pulse * 0.4);
          child.rotation.x += 0.015;
          child.rotation.y += 0.025;
        } else if (userData.type === 'sleepGem') {
          // Gentle floating for sleep gems
          const floatSpeed = 0.5;
          child.position.z = Math.sin(time * floatSpeed + userData.floatPhase) * 0.3;
          child.rotation.x += 0.01;
          child.rotation.y += 0.02;
        } else if (userData.type === 'core') {
          // Central core glow and rotation
          child.rotation.x += 0.005;
          child.rotation.y += 0.01;
          const glow = Math.sin(time * 2) * 0.5 + 0.5;
          (child.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.3 + glow * 0.3;
        }
      });

      // Gentle camera orbit
      cameraRef.current.position.x = Math.sin(time * 0.1) * 0.5;
      cameraRef.current.position.y = Math.cos(time * 0.07) * 0.3;
      cameraRef.current.lookAt(0, 0, 0);

      rendererRef.current.render(sceneRef.current, cameraRef.current);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      canvas.removeEventListener('mousemove', onMouseMove);
      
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

  return (
    <div className={`relative ${className}`}>
      <div 
        ref={containerRef}
        className="w-full h-80 relative overflow-hidden rounded-lg"
        style={{ perspective: '1000px' }}
      />
      
      {/* Health Data Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInitialized ? 1 : 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {/* Steps Data */}
        <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          <div className="flex items-center gap-2">
            <Footprints className="h-4 w-4" />
            <div>
              <div className="font-bold">{stepsData.current.toLocaleString()}</div>
              <div className="text-xs opacity-80">of {stepsData.goal.toLocaleString()} steps</div>
            </div>
          </div>
        </div>

        {/* Heart Rate Data */}
        <div className="absolute top-4 right-4 bg-red-600/90 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            <div>
              <div className="font-bold">{heartRateData.current} BPM</div>
              <div className="text-xs opacity-80">Current rate</div>
            </div>
          </div>
        </div>

        {/* Sleep Data */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-purple-600/90 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          <div className="flex items-center gap-2">
            <Moon className="h-4 w-4" />
            <div>
              <div className="font-bold">{sleepData.hours}h sleep</div>
              <div className="text-xs opacity-80">{sleepData.quality} quality</div>
            </div>
          </div>
        </div>

        {/* Energy Core Status */}
        <div className="absolute bottom-4 right-4 bg-yellow-600/90 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <div>
              <div className="font-bold">Energy Core</div>
              <div className="text-xs opacity-80">Synchronized</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ThreeDHealthRings;