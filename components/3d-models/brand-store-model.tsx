"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Cylinder } from "@react-three/drei";
import type * as THREE from "three";

function BrandStoreMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.35;
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Box args={[1.3, 1.4, 0.5]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#22c55e" metalness={0.2} roughness={0.6} />
      </Box>
      <Box args={[1.45, 0.35, 0.55]} position={[0, 0.85, 0]}>
        <meshStandardMaterial color="#16a34a" metalness={0.1} roughness={0.7} />
      </Box>
      <Box args={[0.45, 0.75, 0.12]} position={[0, -0.25, 0.35]}>
        <meshStandardMaterial color="#15803d" metalness={0.3} roughness={0.4} />
      </Box>
      <Cylinder
        args={[0.05, 0.05, 0.15]}
        position={[0.2, -0.2, 0.43]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <meshStandardMaterial color="#f59e0b" metalness={0.8} />
      </Cylinder>
      <Box args={[0.4, 0.4, 0.12]} position={[-0.35, 0.45, 0.35]}>
        <meshStandardMaterial
          color="#bfdbfe"
          metalness={0.7}
          roughness={0.1}
          emissive="#93c5fd"
          emissiveIntensity={0.3}
        />
      </Box>
      <Box args={[0.4, 0.4, 0.12]} position={[0.35, 0.45, 0.35]}>
        <meshStandardMaterial
          color="#bfdbfe"
          metalness={0.7}
          roughness={0.1}
          emissive="#93c5fd"
          emissiveIntensity={0.3}
        />
      </Box>
      <Cylinder args={[0.05, 0.05, 0.55]} position={[0.65, 0.55, 0]}>
        <meshStandardMaterial color="#292524" metalness={0.6} />
      </Cylinder>
    </group>
  );
}

export default function BrandStoreModel({
  hoverTrigger,
}: {
  hoverTrigger?: boolean;
} = {}) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="w-full h-full"
    >
      <Canvas camera={{ position: [0, 0, 3.4] }} className="w-full h-full">
        <ambientLight intensity={0.9} />
        <pointLight position={[10, 10, 10]} intensity={1.4} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <BrandStoreMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
