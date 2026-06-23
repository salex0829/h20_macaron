"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

type Props = {
  index: number;
  color: string;
  thickness: number;
  geometric: boolean;
  phase: number;
  opacity?: number;
};

export function LayerDisk({ index, color, thickness, geometric, phase, opacity = 0.84 }: Props) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = index * 0.48 - 1.68 + Math.sin(t * 0.65 + phase + index) * 0.035;
    ref.current.rotation.y = t * (0.045 + index * 0.004) * (index % 2 ? -1 : 1) + phase;
    ref.current.rotation.z = Math.sin(t * 0.3 + index) * 0.018;
  });

  const scale = 1 - index * 0.025 + Math.sin(index * 2.1) * 0.055;

  return (
    <group ref={ref} scale={[scale, 1, scale]}>
      {geometric ? (
        <RoundedBox args={[2.28, thickness, 1.75]} radius={0.24} smoothness={5} castShadow receiveShadow>
          <meshPhysicalMaterial color={color} transparent opacity={opacity} roughness={0.48} transmission={0.05} clearcoat={0.2} />
        </RoundedBox>
      ) : (
        <mesh castShadow receiveShadow rotation={[0, index * 0.15, 0]}>
          <cylinderGeometry args={[1.16, 1.22, thickness, 48]} />
          <meshPhysicalMaterial color={color} transparent opacity={opacity} roughness={0.52} transmission={0.06} clearcoat={0.15} />
        </mesh>
      )}
    </group>
  );
}
