"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Cone, Sphere } from "@react-three/drei";
import type * as THREE from "three";

function QuickCommerceMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.08;
        groupRef.current.rotation.z = 0.28 * Math.sin(state.clock.elapsedTime * 4);
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
        groupRef.current.rotation.z = 0.12 * Math.sin(state.clock.elapsedTime * 1.5);
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.07;
    }
  });

  return (
    <group ref={groupRef}>
      <Cone args={[0.25, 0.6, 6]} position={[0, 0.7, 0]}>
        <meshStandardMaterial
          color="#fbbf24"
          metalness={0.8}
          emissive="#fbbf24"
          emissiveIntensity={0.6}
        />
      </Cone>
      <Box args={[0.12, 0.95, 0.12]} position={[0, 0.15, 0]}>
        <meshStandardMaterial
          color="#f59e0b"
          metalness={0.7}
          emissive="#f59e0b"
          emissiveIntensity={0.5}
        />
      </Box>
      <Sphere args={[0.4, 32, 32]} position={[0, -0.8, 0]}>
        <meshStandardMaterial
          color="#f97316"
          metalness={0.7}
          emissive="#f97316"
          emissiveIntensity={0.5}
        />
      </Sphere>
      <Box args={[0.18, 0.18, 0.18]} position={[0.35, 0.5, 0]}>
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={0.6}
        />
      </Box>
      <Box args={[0.18, 0.18, 0.18]} position={[-0.35, -0.2, 0]}>
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={0.6}
        />
      </Box>
    </group>
  );
}

export default function QuickCommerceModel({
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
        <ambientLight intensity={0.9} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, 5]} intensity={0.7} />
        <QuickCommerceMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
