"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Plane } from "@react-three/drei";
import type * as THREE from "three";

function VideoMesh({ isHovering }: { isHovering: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovering) {
        groupRef.current.rotation.y += 0.06;
      } else {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
      }
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <Box args={[1.4, 0.95, 0.12]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1f2937" metalness={0.4} roughness={0.3} />
      </Box>
      <Plane args={[1.3, 0.85]} position={[0, 0, 0.1]}>
        <meshStandardMaterial color="#0f172a" />
      </Plane>
      <Box args={[0.5, 0.5, 0.15]} position={[0, 0, 0.12]}>
        <meshStandardMaterial
          color="#f97316"
          emissive="#f97316"
          emissiveIntensity={0.6}
        />
      </Box>
      <Box args={[0.2, 0.2, 0.16]} position={[0.05, 0, 0.14]}>
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={0.7}
        />
      </Box>
      <Box args={[1.2, 0.08, 0.11]} position={[0, -0.35, 0.1]}>
        <meshStandardMaterial color="#f59e0b" />
      </Box>
    </group>
  );
}

export default function VideographyModel({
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
        <VideoMesh isHovering={isHovering || (hoverTrigger ?? false)} />
      </Canvas>
    </div>
  );
}
