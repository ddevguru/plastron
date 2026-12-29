"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Cylinder, Sphere } from "@react-three/drei";
import type * as THREE from "three";

function CameraMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.35;
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.6) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <Box args={[1.4, 1, 0.7]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.4} />
      </Box>
      <Cylinder args={[0.6, 0.55, 0.5, 32]} position={[0, 0, 0.5]}>
        <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Sphere args={[0.5, 32, 32]} position={[0, 0, 0.85]}>
        <meshStandardMaterial
          color="#60a5fa"
          metalness={0.9}
          roughness={0.05}
          transparent
          opacity={0.8}
        />
      </Sphere>
      <Sphere args={[0.25, 32, 32]} position={[0, 0, 0.95]}>
        <meshStandardMaterial
          color="#93c5fd"
          emissive="#93c5fd"
          emissiveIntensity={0.4}
        />
      </Sphere>
      <Box args={[0.4, 0.5, 0.2]} position={[0.65, 0.4, 0]}>
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={0.5}
        />
      </Box>
      <Box args={[0.3, 0.25, 0.15]} position={[-0.5, 0.3, 0]}>
        <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.5} />
      </Box>
    </group>
  );
}

export default function PhotographyModel({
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
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, 10]} intensity={0.6} />
        <CameraMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
