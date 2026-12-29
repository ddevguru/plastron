"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Sphere } from "@react-three/drei";
import type * as THREE from "three";

function PaletteMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.3;
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.06;
    }
  });

  const colors = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#8b5cf6",
  ];

  return (
    <group ref={groupRef}>
      <Box args={[1.6, 1.3, 0.12]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#d2691e" metalness={0.1} roughness={0.7} />
      </Box>
      {colors.map((color, idx) => {
        const angle = (idx / colors.length) * Math.PI * 2;
        const x = 0.5 * Math.cos(angle);
        const y = 0.5 * Math.sin(angle);
        return (
          <Sphere key={idx} args={[0.22, 32, 32]} position={[x, y, 0.15]}>
            <meshStandardMaterial
              color={color}
              metalness={0.2}
              roughness={0.4}
              emissive={color}
              emissiveIntensity={0.5}
            />
          </Sphere>
        );
      })}
      <Sphere args={[0.25, 32, 32]} position={[0, 0, 0.15]}>
        <meshStandardMaterial
          color="#fbbf24"
          metalness={0.3}
          roughness={0.5}
          emissive="#fbbf24"
          emissiveIntensity={0.5}
        />
      </Sphere>
    </group>
  );
}

export default function GraphicDesignModel({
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
        <pointLight position={[10, 10, 10]} intensity={1.4} />
        <pointLight position={[-10, -10, 5]} intensity={0.6} />
        <PaletteMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
