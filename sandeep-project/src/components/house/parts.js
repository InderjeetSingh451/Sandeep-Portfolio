"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { levels } from "./state";

const cache = new Map();
export function paint(color, roughness = 0.75, metalness = 0) {
  const key = `${color}|${roughness}|${metalness}`;
  if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  return cache.get(key);
}

export function Box({ p, s, c, r = 0.04, rot, rough, metal, shadow = true }) {
  return (
    <RoundedBox args={s} radius={Math.min(r, Math.min(...s) / 2.1)} smoothness={2} position={p} rotation={rot} material={paint(c, rough, metal)} castShadow={shadow} receiveShadow />
  );
}

export function Rod({ p, r = 0.05, h = 1, c, rot, rough, metal, r2, seg = 20 }) {
  return (
    <mesh position={p} rotation={rot} material={paint(c, rough, metal)} castShadow receiveShadow>
      <cylinderGeometry args={[r, r2 ?? r, h, seg]} />
    </mesh>
  );
}

export function Ball({ p, r = 0.1, c, scale, rough }) {
  return (
    <mesh position={p} scale={scale} material={paint(c, rough)} castShadow receiveShadow>
      <sphereGeometry args={[r, 24, 18]} />
    </mesh>
  );
}

// Anything that shines: it follows its room's power level.
export function Glow({ room, color, power = 3, idle = 0, blink = 0, base = "#20242e", children, ...mesh }) {
  const material = useRef(null);
  useFrame(({ clock }) => {
    const wave = blink ? 0.55 + 0.45 * Math.sin(clock.elapsedTime * blink) : 1;
    material.current.emissiveIntensity = idle + levels[room] * power * wave;
  });
  return (
    <mesh {...mesh}>
      {children}
      <meshStandardMaterial ref={material} color={base} emissive={color} emissiveIntensity={0} roughness={0.4} />
    </mesh>
  );
}

export function RoomLight({ room, p, color = "#ffc37a", power = 12, distance = 5.5 }) {
  const light = useRef(null);
  useFrame(() => {
    light.current.intensity = levels[room] * power;
  });
  return <pointLight ref={light} position={p} color={color} intensity={0} distance={distance} decay={1.7} />;
}

// A wire with current running through it.
export function LiveWire({ points, room = "utility", color = "#ffb02e", pulse = "#fff0b8", count = 3, speed = 0.12, radius = 0.028, smooth = false }) {
  const curve = useMemo(() => {
    const v = points.map((q) => new THREE.Vector3(...q));
    if (smooth) return new THREE.CatmullRomCurve3(v);
    const path = new THREE.CurvePath();
    for (let i = 1; i < v.length; i++) path.add(new THREE.LineCurve3(v[i - 1], v[i]));
    return path;
  }, [points, smooth]);
  const pulses = useRef(null);
  const wire = useRef(null);
  const spot = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    wire.current.emissiveIntensity = levels[room] * 0.9;
    pulses.current.children.forEach((dot, i) => {
      const t = (clock.elapsedTime * speed + i / count) % 1;
      curve.getPointAt(t, spot);
      dot.position.copy(spot);
      dot.scale.setScalar(levels[room] * Math.min(1, t * 12, (1 - t) * 12) + 0.0001);
    });
  });

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, smooth ? 60 : points.length * 24, radius, 6]} />
        <meshStandardMaterial ref={wire} color="#2a2f3d" emissive={color} emissiveIntensity={0} roughness={0.5} />
      </mesh>
      <group ref={pulses}>
        {Array.from({ length: count }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[radius * 2.1, 12, 10]} />
            <meshStandardMaterial color="#000" emissive={pulse} emissiveIntensity={6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
