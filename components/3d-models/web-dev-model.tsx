"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";

function WebDevMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.3;
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={[1.4, 1.6, 0.12]} radius={0.08} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.2} roughness={0.5} />
      </RoundedBox>
      {[0.65, 0.3, -0.05, -0.4].map((yPos, idx) => (
        <Box key={idx} args={[1.25, 0.2, 0.13]} position={[0, yPos, 0.08]}>
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#10b981" : "#0ea5e9"}
            emissive={idx % 2 === 0 ? "#10b981" : "#0ea5e9"}
            emissiveIntensity={0.4}
          />
        </Box>
      ))}
      <Box args={[0.08, 0.2, 0.13]} position={[0.55, -0.4, 0.08]}>
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={0.6}
        />
      </Box>
    </group>
  );
}

export default function WebDevModel({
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
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <WebDevMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
