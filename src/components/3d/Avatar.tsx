import  { useEffect, useMemo, useRef } from "react";
import { useFrame, useGraph, useThree } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { useGLTF, useFBX, useAnimations } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import * as THREE from "three";
import { useControls } from "leva";

// ✅ Utility: Remove root motion (position/rotation from Hips bone)

function stripRootMotion(clip: THREE.AnimationClip) {
  clip.tracks = clip?.tracks?.filter((track) => {
    const name = (track as unknown as { name?: string })?.name ?? "";
    const shouldStrip =
      name.includes("Hips.position") ||
      name.includes("Hips.quaternion") ||
      name.includes("Hips.rotation");

    if (shouldStrip) {
      console.log("Stripped track:", name);
    }

    return !shouldStrip;
  });
}

type AvatarProps = ThreeElements['group'];

export function Avatar(props: AvatarProps) {
  const group = useRef<THREE.Group | null>(null);

  // 🎛️ UI Controls (Leva)
  const { headFollow, cursorFollow, animation } = useControls({
    headFollow: false,
    cursorFollow: false,
    animation: {
      value: "typingAnimation",
      options: ["typingAnimation", "standingIdleAnimation", "fallingAnimation"],
    },
  });

  // 🎭 Load base model (Ready Player Me .glb)
  const { scene } = useGLTF("models/68692f44fed6d4aa11015d13.glb");
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone) as unknown as {
    nodes: Record<string, any>;
    materials: Record<string, any>;
  };

  // 🎬 Load Mixamo animations (FBX)
  const { animations: typingAnimation } = useFBX("animations/Typing.fbx");
  const { animations: standingIdleAnimation } = useFBX("animations/Standing Idle.fbx");
  const { animations: fallingAnimation } = useFBX("animations/Falling Idle.fbx");

  // 🏷️ Name clips for useAnimations
  typingAnimation[0].name = "Typing";
  standingIdleAnimation[0].name = "StandingIdle";
  fallingAnimation[0].name = "FallingIdle";

  // ✅ Strip root motion
  console.log(typingAnimation[0],'before strip');
  stripRootMotion(typingAnimation[0]);
  stripRootMotion(standingIdleAnimation[0]);
  stripRootMotion(fallingAnimation[0]);

    console.log(typingAnimation[0],'after strip');

  // 🎞️ Bind animations to model group
  const { actions } = useAnimations(
    [typingAnimation[0], standingIdleAnimation[0], fallingAnimation[0]],
    group
  );

  // 🎮 Animation switching
  useEffect(() => {
    if (!actions) return;

    Object.values(actions).forEach((a) => a?.fadeOut(0.2));

    const actionMap: Record<string, 'Typing' | 'StandingIdle' | 'FallingIdle'> = {
      typingAnimation: 'Typing',
      standingIdleAnimation: 'StandingIdle',
      fallingAnimation: 'FallingIdle',
    };

    const actionName = actionMap[animation] ?? 'Typing';

    actions?.[actionName]?.reset().fadeIn(0.3).play();
  }, [animation, actions]);

  // 🧠 Optional: lookAt logic
  useFrame((state) => {
    if (headFollow && group?.current) {
      group.current?.getObjectByName("Head")?.lookAt(state.camera.position);
    } else if (cursorFollow && group?.current) {
      const target = new THREE.Vector3(state.pointer.x, state.pointer.y, 1);
      group.current?.getObjectByName("Spine2")?.lookAt(target);
    }

    // Optional debug logs
    // const worldPos = new THREE.Vector3();
    // group.current.getWorldPosition(worldPos);
    // console.log("Model position:", worldPos);
  });

  return (
    <group {...props}>
      <group ref={group} dispose={null}>
        <primitive object={nodes.Hips} />
        <skinnedMesh
          geometry={nodes.Wolf3D_Hair.geometry}
          material={materials.Wolf3D_Hair}
          skeleton={nodes.Wolf3D_Hair.skeleton}
        />
        <skinnedMesh
          geometry={nodes.Wolf3D_Outfit_Top.geometry}
          material={materials.Wolf3D_Outfit_Top}
          skeleton={nodes.Wolf3D_Outfit_Top.skeleton}
        />
        <skinnedMesh
          geometry={nodes.Wolf3D_Outfit_Bottom.geometry}
          material={materials.Wolf3D_Outfit_Bottom}
          skeleton={nodes.Wolf3D_Outfit_Bottom.skeleton}
        />
        <skinnedMesh
          geometry={nodes.Wolf3D_Outfit_Footwear.geometry}
          material={materials.Wolf3D_Outfit_Footwear}
          skeleton={nodes.Wolf3D_Outfit_Footwear.skeleton}
        />
        <skinnedMesh
          geometry={nodes.Wolf3D_Body.geometry}
          material={materials.Wolf3D_Body}
          skeleton={nodes.Wolf3D_Body.skeleton}
        />
        <skinnedMesh
          name="EyeLeft"
          geometry={nodes.EyeLeft.geometry}
          material={materials.Wolf3D_Eye}
          skeleton={nodes.EyeLeft.skeleton}
          morphTargetDictionary={nodes.EyeLeft.morphTargetDictionary}
          morphTargetInfluences={nodes.EyeLeft.morphTargetInfluences}
        />
        <skinnedMesh
          name="EyeRight"
          geometry={nodes.EyeRight.geometry}
          material={materials.Wolf3D_Eye}
          skeleton={nodes.EyeRight.skeleton}
          morphTargetDictionary={nodes.EyeRight.morphTargetDictionary}
          morphTargetInfluences={nodes.EyeRight.morphTargetInfluences}
        />
        <skinnedMesh
          name="Wolf3D_Head"
          geometry={nodes.Wolf3D_Head.geometry}
          material={materials.Wolf3D_Skin}
          skeleton={nodes.Wolf3D_Head.skeleton}
          morphTargetDictionary={nodes.Wolf3D_Head.morphTargetDictionary}
          morphTargetInfluences={nodes.Wolf3D_Head.morphTargetInfluences}
        />
        <skinnedMesh
          name="Wolf3D_Teeth"
          geometry={nodes.Wolf3D_Teeth.geometry}
          material={materials.Wolf3D_Teeth}
          skeleton={nodes.Wolf3D_Teeth.skeleton}
          morphTargetDictionary={nodes.Wolf3D_Teeth.morphTargetDictionary}
          morphTargetInfluences={nodes.Wolf3D_Teeth.morphTargetInfluences}
        />
      </group>
    </group>
  );
}

// ⚠️ Preload the glb for performance
useGLTF.preload("models/68692f44fed6d4aa11015d13.glb");
