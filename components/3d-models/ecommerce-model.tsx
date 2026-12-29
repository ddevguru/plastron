"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import type * as THREE from "three";

const bars = [
  { height: 0.7, color: "#06b6d4" },
  { height: 1.1, color: "#10b981" },
  { height: 0.9, color: "#06b6d4" },
  { height: 1.3, color: "#10b981" },
  { height: 0.8, color: "#06b6d4" },
];

function EcommerceMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.3;
      }
    }
    barsRef.current.forEach((bar, idx) => {
      if (bar) {
        const speed = isHovering ? 4 : 1.5;
        const amp = isHovering ? 0.3 : 0.12;
        bar.scale.y = 0.85 + amp * Math.sin(state.clock.elapsedTime * speed + 0.5 * idx);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {bars.map((bar, idx) => (
        <Box
          key={idx}
          ref={(el) => {
            if (el) barsRef.current[idx] = el;
          }}
          args={[0.28, bar.height, 0.28]}
          position={[-0.6 + 0.32 * idx, bar.height / 2 - 0.55, 0]}
        >
          <meshStandardMaterial
            color={bar.color}
            metalness={0.5}
            roughness={0.2}
            emissive={bar.color}
            emissiveIntensity={0.4}
          />
        </Box>
      ))}
      <Box args={[1.5, 0.12, 0.28]} position={[0, -0.6, 0]}>
        <meshStandardMaterial color="#94a3b8" metalness={0.3} roughness={0.4} />
      </Box>
      <Box args={[0.1, 1.5, 0.28]} position={[-0.75, 0.15, 0]}>
        <meshStandardMaterial color="#64748b" metalness={0.3} roughness={0.4} />
      </Box>
    </group>
  );
}

export default function EcommerceModel({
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
        <EcommerceMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
