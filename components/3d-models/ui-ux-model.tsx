"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";

function UiUxMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
        groupRef.current.rotation.x = 0.2 * Math.sin(state.clock.elapsedTime * 2.5);
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.35;
        groupRef.current.rotation.x = 0.06 * Math.sin(state.clock.elapsedTime);
      }
    }
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={[0.7, 1.5, 0.12]} radius={0.08} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1f2937" metalness={0.4} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.64, 1.42, 0.1]} radius={0.07} position={[0, 0, 0.08]}>
        <meshStandardMaterial color="#0f172a" />
      </RoundedBox>
      <Box args={[0.58, 0.28, 0.12]} position={[0, 0.55, 0.1]}>
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.5}
        />
      </Box>
      <Box args={[0.52, 0.25, 0.12]} position={[0, 0.18, 0.1]}>
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.3}
        />
      </Box>
      <Box args={[0.52, 0.25, 0.12]} position={[0, -0.1, 0.1]}>
        <meshStandardMaterial
          color="#0891b2"
          emissive="#0891b2"
          emissiveIntensity={0.3}
        />
      </Box>
      <Box args={[0.52, 0.2, 0.12]} position={[0, -0.52, 0.1]}>
        <meshStandardMaterial color="#d4d4d8" />
      </Box>
    </group>
  );
}

export default function UiUxModel({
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
        <ambientLight intensity={0.9} />
        <pointLight position={[10, 10, 10]} intensity={1.3} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <UiUxMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
