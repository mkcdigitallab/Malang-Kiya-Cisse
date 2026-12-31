"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function CoreMesh({ reducedMotion, pointer }: { reducedMotion: boolean; pointer: THREE.Vector2 }) {
  const group = useRef<THREE.Group>(null);
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewPosition = -viewPosition.xyz;
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDirection = normalize(vViewPosition);
        float fresnel = pow(1.0 - max(dot(normal, viewDirection), 0.0), 2.2);
        float scan = 0.5 + 0.5 * sin(gl_FragCoord.y * 0.11 + uTime * 1.8);
        vec3 cyan = vec3(0.0, 0.82, 1.0);
        vec3 violet = vec3(0.48, 0.28, 1.0);
        vec3 color = mix(cyan, violet, fresnel);
        float alpha = 0.22 + fresnel * 0.72;
        gl_FragColor = vec4(color * (0.78 + scan * 0.22), alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }), []);

  useFrame((state, delta) => {
    if (material.uniforms.uTime) material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    if (group.current) {
      const idleY = reducedMotion ? 0 : state.clock.elapsedTime * 0.055;
      const idleX = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.32) * 0.055;
      const targetY = pointer.x * 0.28 + idleY;
      const targetX = -pointer.y * 0.18 + idleX;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 4, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 4, delta);
    }
  });

  return (
    <group
      ref={group}
      onPointerMove={(event) => pointer.set(event.pointer.x, event.pointer.y)}
      onPointerLeave={() => pointer.set(0, 0)}
    >
      <mesh>
        <icosahedronGeometry args={[1.08, 5]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh scale={1.015}>
        <icosahedronGeometry args={[1.08, 2]} />
        <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2.7, 0.2, 0.15]}>
        <torusGeometry args={[1.42, 0.006, 8, 180]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[0.4, 0.2, Math.PI / 2.4]}>
        <torusGeometry args={[1.55, 0.004, 8, 180]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function HoloCore() {
  const reducedMotion = useReducedMotion() ?? false;
  const pointer = useRef(new THREE.Vector2());

  return (
    <div className="holo-stage" aria-label="Noyau holographique interactif" role="img">
      <div className="holo-orbit holo-orbit-one" />
      <div className="holo-orbit holo-orbit-two" />
      <Canvas
        camera={{ position: [0, 0, 4.3], fov: 42 }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="holo-fallback" aria-hidden="true" />}
      >
        <Suspense fallback={null}>
          <Float speed={reducedMotion ? 0 : 0.35} rotationIntensity={0.08} floatIntensity={0.08}>
            <CoreMesh reducedMotion={reducedMotion} pointer={pointer.current} />
          </Float>
        </Suspense>
      </Canvas>
      <div className="holo-caption">
        <span className="status-dot" />
        <span>MKC / CORE SYSTEM</span>
        <span className="holo-caption-value">ONLINE</span>
      </div>
    </div>
  );
}
