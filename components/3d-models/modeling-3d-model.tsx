"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Sphere } from "@react-three/drei";
import type * as THREE from "three";

function Modeling3DMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      const speed = isHovering ? 1.8 : 0.45;
      groupRef.current.rotation.x += 0.6 * delta * speed;
      groupRef.current.rotation.y += 0.8 * delta * speed;
    }
  });

  return (
    <group ref={groupRef}>
      <Box args={[0.9, 0.9, 0.9]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#a855f7" metalness={0.5} roughness={0.3} />
      </Box>
      <Box args={[0.6, 0.6, 0.6]} position={[0.55, 0.55, 0.55]}>
        <meshStandardMaterial
          color="#d8b4fe"
          metalness={0.6}
          roughness={0.2}
          emissive="#c084fc"
          emissiveIntensity={0.4}
        />
      </Box>
      <Box args={[0.6, 0.6, 0.6]} position={[-0.55, -0.55, -0.55]}>
        <meshStandardMaterial color="#7c3aed" metalness={0.4} roughness={0.4} />
      </Box>
      <Sphere args={[0.35, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#c084fc"
          metalness={0.7}
          roughness={0.2}
          emissive="#c084fc"
          emissiveIntensity={0.5}
        />
      </Sphere>
    </group>
  );
}

export default function Modeling3DModel({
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
      <Canvas camera={{ position: [0, 0, 3] }} className="w-full h-full">
        <ambientLight intensity={0.85} />
        <pointLight position={[10, 10, 10]} intensity={1.3} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <Modeling3DMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
