"use client";
import First from "@/components/3d/First";
import MainCanvas from "@/components/3d/MainCanvas";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <MainCanvas />
        {/* <Canvas>
          <ambientLight intensity={Math.PI / 2} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.15}
            penumbra={1}
            decay={0}
            intensity={Math.PI}
          />
          <pointLight
            position={[-10, -10, -10]}
            decay={0}
            intensity={Math.PI}
          />
          <First position={[-1.2, 0, 0]} />
          <First position={[1.2, 0, 0]} />
        </Canvas> */}
      </main>
    </div>
  );
}
