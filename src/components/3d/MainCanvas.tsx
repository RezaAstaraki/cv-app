"use client";

import { Canvas } from "@react-three/fiber";
import { Avatar } from "./Avatar";
import { OrbitControls } from "@react-three/drei";

type Props = {};

export default function MainCanvas({}: Props) {
  return (
    <Canvas
    style={{height:"100%"}}
    camera={{ position: [0, 2, 5], fov: 30 }}
      fallback={<div>Sorry no WebGL supported!</div>}
      className="border"
    >
      <OrbitControls/>
      <color attach="background" args={["#ececec"]} />
      {/* <ambientLight color={0x00ff00} /> */}
      <ambientLight intensity={2.5}/>
      {/* <mesh>
        <boxGeometry />
        <meshStandardMaterial />
      </mesh> */}

      <Avatar/>
    </Canvas>
  );
}
