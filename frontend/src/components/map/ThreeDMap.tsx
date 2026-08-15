import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Line, Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';

const Terrain = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(30, 30, 60, 60);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.5) * Math.cos(y * 0.5) * 1.5 + Math.sin(x * 0.2 + y * 0.3) * 2;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -2, -5]}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial color="#0000EE" wireframe={true} transparent opacity={0.15} />
      </mesh>
      <gridHelper args={[30, 30, '#172B22', '#05053D']} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]} />
    </group>
  );
};

const TacticalMarkers = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.5, -5]}>
      {/* Friendly Unit */}
      <group position={[-2, 1, 2]}>
        <Sphere args={[0.15, 16, 16]}>
          <meshBasicMaterial color="#3D3DFF" />
        </Sphere>
        <Html position={[0.5, 0.5, 0]} center className="pointer-events-none">
          <div className="bg-bg-card/90 border border-primary-bright/50 p-2 text-xs font-mono text-white whitespace-nowrap shadow-[0_0_15px_rgba(61,61,255,0.3)]">
            <div className="text-primary-bright font-bold">UNIT-07</div>
            <div className="text-accent">STATUS: READY</div>
          </div>
        </Html>
      </group>

      {/* Threat Zone */}
      <group position={[4, 0.5, -3]}>
        <Box args={[1.5, 0.1, 1.5]}>
          <meshBasicMaterial color="#FF4136" transparent opacity={0.3} wireframe />
        </Box>
        <Html position={[0, 1, 0]} center className="pointer-events-none">
          <div className="bg-bg-card/90 border border-semantic-critical/50 p-2 text-xs font-mono text-white whitespace-nowrap shadow-[0_0_15px_rgba(255,65,54,0.3)]">
            <div className="text-semantic-critical font-bold">THREAT-ALPHA</div>
            <div className="text-neutral-300">PROBABILITY: <span className="text-white">0.84</span></div>
          </div>
        </Html>
      </group>

      {/* COA Route / Line */}
      <Line
        points={[
          [-2, 1, 2],
          [0, 1.5, 0],
          [3, 0.5, -2]
        ]}
        color="#F59E0B"
        lineWidth={2}
        dashed={true}
        dashSize={0.2}
        gapSize={0.1}
      />
      
      <group position={[0.5, 1.8, 0]}>
        <Html center className="pointer-events-none">
          <div className="bg-bg-card/90 border border-semantic-warning/50 p-2 text-xs font-mono text-white whitespace-nowrap shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            <div className="text-semantic-warning font-bold">COA-02 ROUTE</div>
            <div className="text-accent">SUCCESS: 87%</div>
          </div>
        </Html>
      </group>
    </group>
  );
};

export const ThreeDMap = () => {
  return (
    <div className="w-full h-full absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 5, 12], fov: 45 }}>
        <color attach="background" args={['#050507']} />
        <fog attach="fog" args={['#050507', 8, 25]} />
        <ambientLight intensity={0.5} />
        <Terrain />
        <TacticalMarkers />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};
