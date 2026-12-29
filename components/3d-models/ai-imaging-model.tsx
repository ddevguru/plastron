"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Sphere, Torus } from "@react-three/drei";
import type * as THREE from "three";

function AiImagingMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (isHovering ? 2.2 : 0.45);
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * (isHovering ? 1.8 : 0.5);
      torusRef.current.rotation.z += delta * (isHovering ? 1.2 : 0.3);
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere args={[0.55, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#ec4899"
          metalness={0.8}
          roughness={0.1}
          emissive="#ec4899"
          emissiveIntensity={0.6}
        />
      </Sphere>
      <Torus ref={torusRef} args={[0.95, 0.1, 16, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#f472b6"
          metalness={0.7}
          emissive="#f472b6"
          emissiveIntensity={0.5}
        />
      </Torus>
      <Box args={[0.3, 0.3, 0.3]} position={[0.9, 0.9, 0]}>
        <meshStandardMaterial
          color="#fb7185"
          emissive="#fb7185"
          emissiveIntensity={0.5}
        />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[-0.9, -0.9, 0]}>
        <meshStandardMaterial
          color="#f43f5e"
          emissive="#f43f5e"
          emissiveIntensity={0.5}
        />
      </Box>
    </group>
  );
}

export default function AiImagingModel({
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
      <Canvas camera={{ position: [0, 0, 3.2] }} className="w-full h-full">
        <ambientLight intensity={0.85} />
        <pointLight position={[10, 10, 10]} intensity={1.4} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <AiImagingMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
