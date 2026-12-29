"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";

function AppDevMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
        groupRef.current.rotation.z = 0.18 * Math.sin(state.clock.elapsedTime * 2.5);
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.35;
        groupRef.current.rotation.z = 0.08 * Math.sin(state.clock.elapsedTime * 1.2);
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={[0.75, 1.5, 0.14]} radius={0.08} position={[0, 0, 0]}>
        <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.15} />
      </RoundedBox>
      <RoundedBox args={[0.68, 1.4, 0.1]} radius={0.07} position={[0, 0, 0.1]}>
        <meshStandardMaterial color="#1f2937" />
      </RoundedBox>
      <Box args={[0.38, 0.16, 0.12]} position={[0, 0.62, 0.12]}>
        <meshStandardMaterial color="#000" />
      </Box>
      <Box args={[0.58, 0.28, 0.11]} position={[0, 0.3, 0.12]}>
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.5}
        />
      </Box>
      <Box args={[0.58, 0.28, 0.11]} position={[0, -0.08, 0.12]}>
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.4}
        />
      </Box>
      <Box args={[0.58, 0.28, 0.11]} position={[0, -0.46, 0.12]}>
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.4}
        />
      </Box>
    </group>
  );
}

export default function AppDevModel({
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
        <pointLight position={[10, 10, 10]} intensity={1.3} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <AppDevMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
