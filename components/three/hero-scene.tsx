"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial, PointMaterial, Points } from "@react-three/drei";
import { random } from "maath";

export type SceneColors = { accent: string; ink: string; dark: boolean };

/** Procedural studio lighting — no HDR download, so it works offline and loads instantly. */
function Studio({ accent }: { accent: string }) {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={2.2} position={[0, 6, -4]} scale={[20, 6, 1]} />
      <Lightformer form="rect" intensity={1.4} position={[-8, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[16, 10, 1]} />
      <Lightformer form="rect" intensity={1.3} color={accent} position={[8, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[16, 10, 1]} />
      <Lightformer form="rect" intensity={0.9} color={accent} position={[0, -7, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[20, 8, 1]} />
    </Environment>
  );
}

function Orb({ colors }: { colors: SceneColors }) {
  const group = React.useRef<THREE.Group>(null);
  const mesh = React.useRef<THREE.Mesh>(null);
  const ringA = React.useRef<THREE.Mesh>(null);
  const ringB = React.useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const pointer = React.useRef(new THREE.Vector2());

  const wide = viewport.width > 7;
  const baseX = wide ? viewport.width * 0.24 : 0;
  const baseY = wide ? 0 : viewport.height * 0.2;
  const scale = wide ? Math.min(1.45, viewport.height * 0.2) : Math.min(1.2, viewport.width * 0.24);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const scroll = Math.min(1.5, window.scrollY / window.innerHeight);

    // pointer parallax (damped)
    pointer.current.lerp(state.pointer, 1 - Math.exp(-dt * 3));
    g.rotation.y = pointer.current.x * 0.6 + scroll * 1.4;
    g.rotation.x = -pointer.current.y * 0.4 + scroll * 0.5;
    g.position.x = baseX + pointer.current.x * 0.25;
    g.position.y = baseY + pointer.current.y * 0.15 + scroll * 1.2;
    const s = scale * (1 - scroll * 0.35);
    g.scale.setScalar(s);

    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.15;
      mesh.current.rotation.z += dt * 0.05;
    }
    if (ringA.current) ringA.current.rotation.x += dt * 0.35;
    if (ringB.current) ringB.current.rotation.y -= dt * 0.28;
  });

  return (
    <group ref={group}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color={colors.dark ? "#0b0b10" : "#15151a"}
          roughness={0.22}
          metalness={1}
          distort={0.42}
          speed={1.6}
          iridescence={1}
          iridescenceIOR={1.6}
          iridescenceThicknessRange={[100, 600]}
          clearcoat={1}
          clearcoatRoughness={0.25}
        />
      </mesh>
      <mesh ref={ringA} rotation={[1.1, 0.2, 0]}>
        <torusGeometry args={[1.4, 0.007, 12, 160]} />
        <meshBasicMaterial color={colors.accent} />
      </mesh>
      <mesh ref={ringB} rotation={[0.3, 1.2, 0.4]}>
        <torusGeometry args={[1.75, 0.005, 12, 180]} />
        <meshBasicMaterial color={colors.ink} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function Particles({ colors }: { colors: SceneColors }) {
  const ref = React.useRef<THREE.Points>(null);
  const positions = React.useMemo(() => {
    const arr = new Float32Array(2400 * 3);
    random.inSphere(arr, { radius: 5.5 });
    return arr;
  }, []);

  useFrame((state, dt) => {
    const p = ref.current;
    if (!p) return;
    p.rotation.y += dt * 0.025;
    p.rotation.x = THREE.MathUtils.lerp(p.rotation.x, -state.pointer.y * 0.15, 0.04);
    p.rotation.z = THREE.MathUtils.lerp(p.rotation.z, state.pointer.x * 0.1, 0.04);
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={colors.dark ? colors.ink : colors.accent}
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={colors.dark ? 0.55 : 0.7}
      />
    </Points>
  );
}

export default function HeroScene({ colors, active }: { colors: SceneColors; active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      style={{ background: "transparent" }}
    >
      <Studio accent={colors.accent} />
      <ambientLight intensity={0.4} />
      <Orb colors={colors} />
      <Particles colors={colors} />
    </Canvas>
  );
}
