"use client";

import * as THREE from "three";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";

type MeshProps = ThreeElements['mesh'];

export default function First(props: MeshProps) {
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const meshRef = useRef<THREE.Mesh | null>(null);
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta;
  });
  // Subscribe this component to the render-loop,
  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={active ? 1.5 : 1}
      onClick={(event) => setActive(!active)}
      onPointerOver={(event) => setHover(true)}
      onPointerOut={(event) => setHover(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? "hotpink" : "orange"} />
    </mesh>
  );
}
