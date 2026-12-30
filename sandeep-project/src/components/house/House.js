"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { levels } from "./state";
import { Ball, Box, Glow, LiveWire, Rod, RoomLight, paint } from "./parts";

const F1 = 0.15; // ground floor level
const F2 = 2.85; // first floor level
const ROOF = 5.45;
const BACK = -1.55;
const NAVY = "#23376f";

/* ---------- moving pieces ---------- */

function Fan({ p, room }) {
  const blades = useRef(null);
  useFrame((_, dt) => {
    blades.current.rotation.y += Math.min(dt, 0.05) * levels[room] * 9;
  });
  return (
    <group position={p}>
      <Rod p={[0, 0.25, 0]} r={0.025} h={0.5} c="#e9e2d4" />
      <Rod p={[0, 0, 0]} r={0.15} r2={0.11} h={0.13} c="#fff6e6" rough={0.35} />
      <group ref={blades}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
            <Box p={[0.55, -0.01, 0]} s={[0.86, 0.022, 0.2]} c="#ffb347" rot={[0.16, 0, 0]} r={0.01} />
          </group>
        ))}
      </group>
    </group>
  );
}

function Lamp({ p, room, color = "#ffcf87", shade = "#e8543f", drop = 0.5 }) {
  return (
    <group position={p}>
      <Rod p={[0, drop / 2 + 0.12, 0]} r={0.012} h={drop} c="#20242e" />
      <Rod p={[0, 0.06, 0]} r={0.05} r2={0.2} h={0.18} c={shade} rough={0.4} />
      <Glow room={room} color={color} power={5} position={[0, -0.04, 0]} base="#fff1d6">
        <sphereGeometry args={[0.095, 20, 16]} />
      </Glow>
    </group>
  );
}

// Three ribbons of cool air that slide down from the AC.
function Breeze({ p, room }) {
  const group = useRef(null);
  const curves = useMemo(
    () => [0, 1, 2, 3].map((i) => new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map((k) => new THREE.Vector3(-0.45 + i * 0.3 + Math.sin(k * 1.7 + i) * 0.06, -k * 0.22, k * 0.17)))),
    [],
  );
  useFrame(({ clock }) => {
    group.current.children.forEach((m, i) => {
      const t = (clock.elapsedTime * 0.45 + i * 0.27) % 1;
      m.position.set(0, -t * 0.28, t * 0.25);
      m.material.opacity = Math.sin(t * Math.PI) * 0.75 * levels[room];
    });
  });
  return (
    <group ref={group} position={p}>
      {curves.map((c, i) => (
        <mesh key={i}>
          <tubeGeometry args={[c, 30, 0.014, 6]} />
          <meshBasicMaterial color="#8fe9ff" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function Steam({ p, room }) {
  const group = useRef(null);
  useFrame(({ clock }) => {
    group.current.children.forEach((m, i) => {
      const t = (clock.elapsedTime * 0.28 + i / 14) % 1;
      m.position.set(Math.sin(i * 2.4 + t * 3) * 0.13, t * 0.95, Math.cos(i * 1.7) * 0.1);
      m.scale.setScalar(0.4 + t * 1.2);
      m.material.opacity = (1 - t) * Math.min(1, t * 6) * 0.15 * levels[room];
    });
  });
  return (
    <group ref={group} position={p}>
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.1, 12, 10]} />
          <meshBasicMaterial color="#fff" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

// A small Sandeep at work: navy uniform, yellow helmet, tool belt.
function Worker({ p, rot }) {
  const arm = useRef(null);
  const head = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    arm.current.rotation.x = -2.35 + Math.sin(t * 5) * 0.12 * levels.site;
    head.current.rotation.y = Math.sin(t * 0.8) * 0.25;
  });
  const skin = "#b97a50";
  return (
    <group position={p} rotation={rot}>
      {[-0.085, 0.085].map((x) => (
        <group key={x}>
          <Box p={[x, 0.24, 0]} s={[0.13, 0.44, 0.15]} c="#1b2b5c" r={0.05} />
          <Box p={[x, 0.04, 0.03]} s={[0.14, 0.09, 0.22]} c="#4a2f22" r={0.04} />
        </group>
      ))}
      <Box p={[0, 0.65, 0]} s={[0.35, 0.46, 0.22]} c={NAVY} r={0.09} />
      <Box p={[0, 0.46, 0]} s={[0.37, 0.07, 0.24]} c="#7a4a2a" r={0.02} />
      <Box p={[0.17, 0.39, 0.09]} s={[0.1, 0.16, 0.1]} c="#d98f45" r={0.02} />
      <Box p={[0, 0.72, 0.112]} s={[0.36, 0.035, 0.01]} c="#ffe14d" r={0.004} />
      <group ref={head} position={[0, 1.02, 0]}>
        <Ball p={[0, 0, 0]} r={0.145} c={skin} />
        <mesh position={[0, 0.035, 0]} material={paint("#ffc21a", 0.35)} castShadow>
          <sphereGeometry args={[0.172, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <Rod p={[0, 0.04, 0.03]} r={0.2} h={0.02} c="#ffc21a" rough={0.35} />
        <Ball p={[-0.05, -0.01, 0.135]} r={0.016} c="#1a1a1a" />
        <Ball p={[0.05, -0.01, 0.135]} r={0.016} c="#1a1a1a" />
      </group>
      <group position={[-0.215, 0.82, 0]} rotation={[-0.5, 0, -0.1]}>
        <Box p={[0, -0.17, 0]} s={[0.1, 0.36, 0.11]} c={NAVY} r={0.045} />
        <Ball p={[0, -0.38, 0]} r={0.06} c={skin} />
      </group>
      <group ref={arm} position={[0.215, 0.82, 0]} rotation={[-2.35, 0, 0]}>
        <Box p={[0, -0.17, 0]} s={[0.1, 0.36, 0.11]} c={NAVY} r={0.045} />
        <Ball p={[0, -0.38, 0]} r={0.06} c={skin} />
        <Rod p={[0, -0.46, 0]} r={0.025} h={0.14} c="#e8362f" />
        <Rod p={[0, -0.59, 0]} r={0.01} h={0.16} c="#d5dae0" metal={0.9} rough={0.3} />
      </group>
    </group>
  );
}

/* ---------- rooms ---------- */

function Shell({ x0, x1, y, wall, floor, h = 2.5 }) {
  const w = x1 - x0;
  const mid = (x0 + x1) / 2;
  return (
    <>
      <Box p={[mid, y + h / 2, BACK - 0.05]} s={[w, h, 0.1]} c={wall} r={0.005} shadow={false} />
      <Box p={[mid, y + 0.02, 0]} s={[w, 0.05, 3.14]} c={floor} r={0.005} shadow={false} />
      <Box p={[mid, y + 0.1, BACK + 0.02]} s={[w, 0.13, 0.04]} c="#fff4e0" r={0.005} shadow={false} />
    </>
  );
}

function Living() {
  const room = "living";
  return (
    <group>
      <Shell x0={-4.5} x1={-0.5} y={F1} wall="#1f9a94" floor="#b9713f" />
      <RoomLight room={room} p={[-2.5, 2, 0.5]} power={11} />
      <Fan p={[-2.5, 2.1, 0]} room={room} />
      <Box p={[-2.5, F1 + 0.055, 0.35]} s={[2.5, 0.03, 1.5]} c="#ffd9a0" r={0.01} />
      <Box p={[-2.5, F1 + 0.065, 0.35]} s={[2.1, 0.03, 1.1]} c="#e8543f" r={0.01} />
      <Box p={[-2.6, F1 + 0.3, -0.75]} s={[1.9, 0.32, 0.75]} c="#ff8b3d" r={0.1} />
      <Box p={[-2.6, F1 + 0.63, -1.05]} s={[1.9, 0.55, 0.24]} c="#ff8b3d" r={0.1} />
      <Box p={[-3.58, F1 + 0.45, -0.75]} s={[0.24, 0.52, 0.78]} c="#f2762a" r={0.1} />
      <Box p={[-1.62, F1 + 0.45, -0.75]} s={[0.24, 0.52, 0.78]} c="#f2762a" r={0.1} />
      <Box p={[-3.12, F1 + 0.6, -0.8]} s={[0.38, 0.36, 0.14]} c="#ffe08a" r={0.06} rot={[-0.25, 0.2, 0.1]} />
      <Box p={[-2.1, F1 + 0.6, -0.8]} s={[0.38, 0.36, 0.14]} c="#2456c7" r={0.06} rot={[-0.25, -0.2, -0.1]} />
      <Box p={[-2.5, F1 + 0.33, 0.35]} s={[0.95, 0.07, 0.5]} c="#6b3d22" />
      {[[-0.4, 0.18], [0.4, 0.18], [-0.4, -0.18], [0.4, -0.18]].map(([x, z]) => <Rod key={`${x}${z}`} p={[-2.5 + x, F1 + 0.17, 0.35 + z]} r={0.025} h={0.3} c="#6b3d22" />)}
      <Rod p={[-2.35, F1 + 0.42, 0.35]} r={0.06} r2={0.045} h={0.12} c="#fff" />
      {/* floor lamp */}
      <Rod p={[-4.1, F1 + 0.75, -0.95]} r={0.02} h={1.5} c="#ffd27a" metal={0.6} rough={0.3} />
      <Rod p={[-4.1, F1 + 0.05, -0.95]} r={0.17} h={0.05} c="#ffd27a" metal={0.6} rough={0.3} />
      <Glow room={room} color="#ffb75c" power={2.2} position={[-4.1, F1 + 1.55, -0.95]} base="#ffe7bf" castShadow>
        <cylinderGeometry args={[0.15, 0.25, 0.32, 24, 1, true]} />
      </Glow>
      {/* frames and plant */}
      <Box p={[-3.1, 1.75, BACK + 0.03]} s={[0.5, 0.62, 0.05]} c="#fff4e0" />
      <Box p={[-3.1, 1.75, BACK + 0.06]} s={[0.38, 0.5, 0.03]} c="#ffb02e" />
      <Box p={[-2.35, 1.82, BACK + 0.03]} s={[0.62, 0.42, 0.05]} c="#fff4e0" />
      <Box p={[-2.35, 1.82, BACK + 0.06]} s={[0.5, 0.3, 0.03]} c="#e8543f" />
      <Rod p={[-0.95, F1 + 0.2, -1.05]} r={0.2} r2={0.14} h={0.36} c="#fff4e0" />
      {[0, 1, 2, 3, 4].map((i) => <Ball key={i} p={[-0.95 + Math.sin(i * 1.3) * 0.15, F1 + 0.62 + (i % 3) * 0.17, -1.05 + Math.cos(i * 1.3) * 0.13]} r={0.17} c={i % 2 ? "#2fa35a" : "#45c06f"} scale={[0.7, 1.35, 0.7]} />)}
    </group>
  );
}

function Utility() {
  const room = "utility";
  return (
    <group>
      <Shell x0={-0.5} x1={1.5} y={F1} wall="#ffcf6b" floor="#5c6a86" />
      <RoomLight room={room} p={[0.5, 2.25, 0.4]} power={7} color="#ffe2b0" distance={4} />
      {/* distribution board */}
      <group position={[0.5, 1.78, BACK + 0.06]}>
        <Box p={[0, 0, 0]} s={[1.3, 0.95, 0.12]} c="#dfe5ee" r={0.05} rough={0.4} />
        <Box p={[0, 0, 0.055]} s={[1.16, 0.81, 0.04]} c="#2a3350" r={0.02} />
        {[0.19, -0.2].map((y, row) => (
          <group key={y}>
            <Box p={[0, y, 0.085]} s={[1.08, 0.07, 0.02]} c="#a9b4c6" metal={0.7} rough={0.3} r={0.005} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <group key={i} position={[-0.435 + i * 0.174, y, 0.12]}>
                <Box p={[0, 0, 0]} s={[0.15, 0.3, 0.09]} c="#fffaf0" r={0.015} rough={0.4} />
                <Box p={[0, 0.03, 0.055]} s={[0.07, 0.09, 0.05]} c={["#e8362f", "#ffb02e", "#2f6bff"][(i + row) % 3]} r={0.012} rough={0.35} rot={[-0.35, 0, 0]} />
                <Glow room={room} color="#35ff8a" power={4} position={[0, -0.09, 0.05]}>
                  <sphereGeometry args={[0.014, 10, 8]} />
                </Glow>
              </group>
            ))}
          </group>
        ))}
        {["#e8362f", "#ffb02e", "#2f6bff", "#2fa35a"].map((c, i) => <Rod key={c} p={[-0.18 + i * 0.12, 0.62, 0]} r={0.022} h={0.3} c={c} />)}
      </group>
      {/* inverter and battery */}
      <group position={[0.5, F1, -1.05]}>
        <Box p={[0, 0.23, 0]} s={[1.25, 0.42, 0.55]} c="#e8362f" r={0.05} rough={0.45} />
        <Box p={[0, 0.46, 0]} s={[1.28, 0.06, 0.58]} c="#1d2436" r={0.02} />
        {[-0.42, 0.42].map((x, i) => <Rod key={x} p={[x, 0.53, 0.08]} r={0.05} h={0.09} c={i ? "#e8362f" : "#111"} />)}
        <Box p={[0, 0.72, -0.08]} s={[0.78, 0.4, 0.38]} c="#fffaf0" r={0.07} rough={0.35} />
        <Glow room={room} color="#46e6ff" power={2.4} position={[-0.1, 0.77, 0.115]} base="#0b2230">
          <boxGeometry args={[0.36, 0.15, 0.01]} />
        </Glow>
        <Glow room={room} color="#35ff8a" power={5} blink={4} position={[0.22, 0.79, 0.115]}><sphereGeometry args={[0.022, 12, 10]} /></Glow>
        <Glow room={room} color="#ffb02e" power={5} position={[0.3, 0.79, 0.115]}><sphereGeometry args={[0.022, 12, 10]} /></Glow>
        {[0, 1, 2, 3].map((i) => (
          <Glow key={i} room={room} color="#35ff8a" power={2.6} blink={1.2 + i * 0.5} position={[-0.36 + i * 0.24, 0.22, 0.281]} base="#0c2a1a">
            <boxGeometry args={[0.19, 0.13, 0.01]} />
          </Glow>
        ))}
      </group>
    </group>
  );
}

function Kitchen() {
  const room = "kitchen";
  return (
    <group>
      <Shell x0={1.5} x1={4.5} y={F1} wall="#ff9e6d" floor="#f3e3c8" />
      <RoomLight room={room} p={[3, 1.75, 0.3]} power={11} />
      {[2.25, 3, 3.75].map((x, i) => <Lamp key={x} p={[x, 1.85, 0.1]} room={room} shade={["#1f9a94", "#ffc21a", "#e8543f"][i]} />)}
      <Box p={[2.75, F1 + 0.42, -1.2]} s={[2.3, 0.8, 0.62]} c="#1d6f8c" r={0.03} />
      <Box p={[2.75, F1 + 0.86, -1.18]} s={[2.36, 0.08, 0.68]} c="#fff4e0" r={0.02} rough={0.3} />
      {[1.9, 2.47, 3.04, 3.6].map((x) => <Rod key={x} p={[x, F1 + 0.6, -0.87]} r={0.015} h={0.2} c="#ffd27a" rot={[0, 0, Math.PI / 2]} metal={0.7} rough={0.3} />)}
      <Box p={[4.12, F1 + 0.85, -1.15]} s={[0.6, 1.7, 0.7]} c="#e8543f" r={0.08} rough={0.35} />
      <Box p={[3.9, F1 + 1.2, -0.78]} s={[0.035, 0.42, 0.04]} c="#fff4e0" />
      <Rod p={[2.2, F1 + 0.99, -1.15]} r={0.14} h={0.18} c="#d5dae0" metal={0.8} rough={0.25} />
      <Rod p={[2.85, F1 + 0.97, -1.15]} r={0.1} r2={0.07} h={0.13} c="#ffc21a" />
      <Box p={[2.35, 1.92, -1.38]} s={[1.3, 0.5, 0.32]} c="#fff4e0" r={0.03} />
      {/* dining table */}
      <Rod p={[3, F1 + 0.62, 0.55]} r={0.62} h={0.06} c="#8a4b2a" seg={40} />
      <Rod p={[3, F1 + 0.32, 0.55]} r={0.05} h={0.6} c="#6b3d22" />
      {[-0.85, 0.85].map((x) => <Rod key={x} p={[3 + x, F1 + 0.25, 0.6]} r={0.2} r2={0.15} h={0.42} c="#ffc21a" />)}
      <Ball p={[3.05, F1 + 0.72, 0.5]} r={0.075} c="#e8362f" /><Ball p={[2.92, F1 + 0.72, 0.56]} r={0.07} c="#7ec850" />
    </group>
  );
}

function Bedroom() {
  const room = "bedroom";
  return (
    <group>
      <Shell x0={-4.5} x1={-0.5} y={F2} wall="#3d62c9" floor="#c98a55" h={2.4} />
      <RoomLight room={room} p={[-2.5, 4.7, 0.6]} power={9} color="#ffd6a0" />
      <group position={[-2.35, 4.72, BACK + 0.2]}>
        <Box p={[0, 0, 0]} s={[1.35, 0.4, 0.3]} c="#ffffff" r={0.1} rough={0.3} />
        <Box p={[0, -0.14, 0.13]} s={[1.18, 0.05, 0.08]} c="#26304a" r={0.015} />
        <Glow room={room} color="#46e6ff" power={4} position={[0.5, 0.05, 0.153]}><boxGeometry args={[0.13, 0.045, 0.01]} /></Glow>
      </group>
      <Breeze p={[-2.35, 4.48, BACK + 0.38]} room={room} />
      <Box p={[-1.02, 4.45, BACK + 0.04]} s={[0.24, 0.24, 0.06]} c="#fffaf0" r={0.03} />
      <Box p={[-2.6, F2 + 0.2, -0.35]} s={[1.8, 0.3, 2.1]} c="#7a4a2a" r={0.05} />
      <Box p={[-2.6, F2 + 0.42, -0.35]} s={[1.7, 0.22, 2]} c="#fff4e0" r={0.09} />
      <Box p={[-2.6, F2 + 0.48, 0.05]} s={[1.76, 0.2, 1.3]} c="#ff7d6b" r={0.09} />
      <Box p={[-2.6, F2 + 0.62, -1.42]} s={[1.9, 0.9, 0.12]} c="#8a4b2a" r={0.06} />
      <Box p={[-3.02, F2 + 0.61, -1.02]} s={[0.66, 0.2, 0.4]} c="#ffffff" r={0.09} rot={[0.2, 0, 0]} />
      <Box p={[-2.18, F2 + 0.61, -1.02]} s={[0.66, 0.2, 0.4]} c="#ffe08a" r={0.09} rot={[0.2, 0, 0]} />
      <Box p={[-3.95, F2 + 0.28, -1.15]} s={[0.5, 0.5, 0.45]} c="#8a4b2a" />
      <Rod p={[-3.95, F2 + 0.62, -1.15]} r={0.05} h={0.18} c="#ffd27a" />
      <Glow room={room} color="#ffa64d" power={2.4} position={[-3.95, F2 + 0.82, -1.15]} base="#ffe7bf"><cylinderGeometry args={[0.1, 0.18, 0.24, 24, 1, true]} /></Glow>
      <Box p={[-0.95, F2 + 0.95, -1.15]} s={[0.75, 1.85, 0.6]} c="#f3e3c8" r={0.04} />
      <Box p={[-0.95, F2 + 0.95, -0.84]} s={[0.02, 1.7, 0.02]} c="#8a4b2a" r={0.005} />
    </group>
  );
}

function Bath() {
  const room = "bath";
  return (
    <group>
      <Shell x0={-0.5} x1={1.5} y={F2} wall="#8fdcf0" floor="#2d7fa3" h={2.4} />
      <RoomLight room={room} p={[0.5, 4.8, 0.5]} power={6} color="#fff0d8" distance={4} />
      <Box p={[0.5, F2 + 0.62, BACK + 0.02]} s={[1.98, 1.1, 0.04]} c="#2d7fa3" r={0.005} />
      <group position={[0.18, 4.6, BACK + 0.3]}>
        <Rod p={[0, 0, 0]} r={0.27} h={0.72} c="#ffffff" rough={0.25} seg={36} />
        <Ball p={[0, 0.36, 0]} r={0.27} c="#ffffff" scale={[1, 0.3, 1]} rough={0.25} />
        <Rod p={[0, -0.37, 0]} r={0.27} r2={0.2} h={0.1} c="#e8543f" rough={0.35} seg={36} />
        <Glow room={room} color="#ff4a2e" power={6} blink={2} position={[0, -0.18, 0.268]}><sphereGeometry args={[0.032, 14, 12]} /></Glow>
        <Rod p={[-0.1, -0.68, 0]} r={0.022} h={0.6} c="#3f8cff" /><Rod p={[0.1, -0.68, 0]} r={0.022} h={0.6} c="#ff5a3d" />
      </group>
      <Box p={[0.95, 4.42, BACK + 0.04]} s={[0.24, 0.24, 0.06]} c="#fffaf0" r={0.03} />
      <Glow room={room} color="#ff4a2e" power={4} position={[0.95, 4.42, BACK + 0.08]}><boxGeometry args={[0.07, 0.11, 0.02]} /></Glow>
      <Box p={[0.3, F2 + 0.3, -0.75]} s={[1.3, 0.52, 0.85]} c="#ffffff" r={0.18} rough={0.25} />
      <Box p={[0.3, F2 + 0.52, -0.75]} s={[1.08, 0.1, 0.63]} c="#7fe0f5" r={0.04} rough={0.1} />
      <Steam p={[0.3, F2 + 0.6, -0.75]} room={room} />
      <Rod p={[1.2, F2 + 0.3, 0.5]} r={0.16} r2={0.12} h={0.55} c="#ffb02e" />
    </group>
  );
}

function brickTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const g = canvas.getContext("2d");
  g.fillStyle = "#c9a78c";
  g.fillRect(0, 0, 512, 512);
  const tones = ["#c8553a", "#b8462f", "#d4694a", "#bf4f37", "#cd6040"];
  for (let row = 0; row < 16; row++)
    for (let col = -1; col < 8; col++) {
      g.fillStyle = tones[(row * 7 + col * 3 + 20) % 5];
      g.fillRect(col * 64 + (row % 2) * 32 + 2, row * 32 + 2, 59, 27);
    }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Site() {
  const room = "site";
  const brick = useMemo(() => brickTexture(), []);
  const wires = useMemo(
    () => ["#ff3b30", "#ffc21a", "#3f8cff", "#35d07f"].map((c, i) => ({ c, pts: [[3.42 + i * 0.03, 4.1, BACK + 0.12], [3.5 + i * 0.05, 3.8, BACK + 0.32], [3.66 + i * 0.07, 3.6 - i * 0.05, BACK + 0.36], [3.5 + i * 0.09, 3.35, BACK + 0.3], [3.75 + i * 0.05, 3.2, BACK + 0.4]] })),
    [],
  );
  return (
    <group>
      <Box p={[3, F2 + 0.02, 0]} s={[3, 0.05, 3.14]} c="#a39c95" r={0.005} />
      <mesh position={[3, F2 + 1.2, BACK]} receiveShadow>
        <planeGeometry args={[3, 2.4]} />
        <meshStandardMaterial map={brick} roughness={0.95} />
      </mesh>
      <RoomLight room={room} p={[2.7, 4.6, 0.6]} power={11} color="#ffc98f" />
      <Lamp p={[2.6, 4.75, 0.2]} room={room} shade="#20242e" drop={0.42} />
      {/* conduits and boxes */}
      {[[3.45, 4.68, 1.1], [2.2, 4.4, 1.6]].map(([x, y, h]) => <Rod key={x} p={[x, y, BACK + 0.07]} r={0.035} h={h} c="#eef1f5" />)}
      <Rod p={[2.83, 4.1, BACK + 0.07]} r={0.035} h={1.25} c="#eef1f5" rot={[0, 0, Math.PI / 2]} />
      {[[3.45, 4.1], [2.2, 4.1], [2.2, 3.55]].map(([x, y]) => <Box key={`${x}${y}`} p={[x, y, BACK + 0.08]} s={[0.26, 0.26, 0.13]} c="#8f9bb0" metal={0.6} rough={0.4} r={0.02} />)}
      {wires.map((w) => <LiveWire key={w.c} points={w.pts} room={room} color={w.c} pulse={w.c} count={2} speed={0.4} radius={0.016} smooth />)}
      {/* ladder */}
      <group position={[4.02, F2, -0.85]} rotation={[-0.2, -0.25, 0]}>
        {[-0.19, 0.19].map((x) => <Box key={x} p={[x, 0.95, 0]} s={[0.05, 1.9, 0.05]} c="#ffc21a" r={0.01} />)}
        {[0.3, 0.65, 1, 1.35, 1.7].map((y) => <Box key={y} p={[0, y, 0]} s={[0.36, 0.04, 0.07]} c="#ffc21a" r={0.01} />)}
      </group>
      <Worker p={[3.12, F2 + 0.05, -0.75]} rot={[0, 2.5, 0]} />
      {/* toolbox and wire drums */}
      <Box p={[2.05, F2 + 0.17, 0.35]} s={[0.55, 0.26, 0.3]} c="#e8362f" r={0.04} />
      <Box p={[2.05, F2 + 0.34, 0.35]} s={[0.3, 0.05, 0.05]} c="#20242e" />
      {["#ffc21a", "#3f8cff"].map((c, i) => (
        <group key={c} position={[3.75 + i * 0.4, F2 + 0.2, 0.75 - i * 0.35]} rotation={[Math.PI / 2, 0, 0.3]}>
          <Rod p={[0, 0, 0]} r={0.13} h={0.2} c={c} />
          <Rod p={[0, 0.11, 0]} r={0.19} h={0.03} c="#8a4b2a" /><Rod p={[0, -0.11, 0]} r={0.19} h={0.03} c="#8a4b2a" />
        </group>
      ))}
    </group>
  );
}

/* ---------- roof and outside ---------- */

function StringLights() {
  const mesh = useRef(null);
  const count = 46;
  const colors = useMemo(() => ["#ff3b30", "#ffc21a", "#35d07f", "#3f8cff", "#ff6fae"].map((c) => new THREE.Color(c)), []);
  const shade = useMemo(() => new THREE.Color(), []);
  useEffect(() => {
    const m = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const sag = Math.abs(Math.sin(t * Math.PI * 6)) * 0.2;
      m.makeTranslation(-4.5 + t * 9, ROOF + 0.33 - sag, 1.7);
      mesh.current.setMatrixAt(i, m);
      mesh.current.setColorAt(i, colors[i % 5]);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [colors]);
  useFrame(({ clock }) => {
    for (let i = 0; i < count; i++) {
      const on = 0.55 + 0.45 * Math.sin(clock.elapsedTime * 2.2 + i * 1.3);
      mesh.current.setColorAt(i, shade.copy(colors[i % 5]).multiplyScalar(0.12 + levels.roof * on * 3.2));
    }
    mesh.current.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[0.045, 10, 8]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Roof() {
  return (
    <group>
      <Box p={[0, ROOF + 0.18, 1.58]} s={[9.24, 0.36, 0.12]} c="#fff0d6" r={0.02} />
      <Box p={[0, ROOF + 0.18, -1.58]} s={[9.24, 0.36, 0.12]} c="#fff0d6" r={0.02} />
      {[-4.56, 4.56].map((x) => <Box key={x} p={[x, ROOF + 0.18, 0]} s={[0.12, 0.36, 3.2]} c="#fff0d6" r={0.02} />)}
      <StringLights />
      <RoomLight room="roof" p={[-1.7, 7.4, 1.6]} power={9} color="#9fd4ff" distance={5} />
      {[-3.2, -1.7, -0.2].map((x) => (
        <group key={x} position={[x, ROOF + 0.62, -0.25]} rotation={[0.55, 0, 0]}>
          <Box p={[0, 0, 0]} s={[1.36, 0.07, 1.75]} c="#dfe5ee" metal={0.6} rough={0.3} r={0.02} />
          {[-0.43, 0, 0.43].map((cx) =>
            [-0.62, -0.21, 0.21, 0.62].map((cz) => (
              <Glow key={`${cx}${cz}`} room="roof" color="#1f6bff" power={0.75} base="#12317f" position={[cx, 0.04, cz]}>
                <boxGeometry args={[0.4, 0.02, 0.38]} />
              </Glow>
            )),
          )}
        </group>
      ))}
      {[-3.2, -1.7, -0.2].map((x) => <Rod key={x} p={[x, ROOF + 0.45, -0.9]} r={0.03} h={0.95} c="#a9b4c6" metal={0.7} rough={0.3} />)}
      {/* water tank */}
      <group position={[3.2, ROOF, -0.4]}>
        <Rod p={[0, 0.55, 0]} r={0.62} h={1.1} c="#1a2030" rough={0.5} seg={40} />
        {[0.25, 0.55, 0.85].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={paint("#2b3550", 0.5)}><torusGeometry args={[0.625, 0.03, 10, 44]} /></mesh>)}
        <Rod p={[0, 1.18, 0]} r={0.28} r2={0.6} h={0.18} c="#1a2030" rough={0.5} seg={40} />
        <Rod p={[0, 1.3, 0]} r={0.2} h={0.08} c="#2b3550" />
      </group>
    </group>
  );
}

function Camera() {
  const head = useRef(null);
  const beam = useRef(null);
  useFrame(({ clock }) => {
    head.current.rotation.y = 0.45 + Math.sin(clock.elapsedTime * 0.7) * 0.55;
    beam.current.opacity = levels.outside * 0.13;
  });
  return (
    <group position={[4.62, 4.8, 1.35]}>
      <Box p={[0.03, 0, 0]} s={[0.07, 0.3, 0.2]} c="#dfe5ee" r={0.02} />
      <Rod p={[0.17, 0, 0]} r={0.035} h={0.28} c="#dfe5ee" rot={[0, 0, Math.PI / 2]} />
      <group ref={head} position={[0.34, 0, 0]}>
        <group rotation={[0.28, 0, 0]}>
          <Box p={[0, 0.02, 0.16]} s={[0.24, 0.22, 0.56]} c="#ffffff" r={0.07} rough={0.3} />
          <Box p={[0, 0.15, 0.2]} s={[0.29, 0.035, 0.66]} c="#e8543f" r={0.015} />
          <Rod p={[0, 0.02, 0.45]} r={0.085} h={0.05} c="#0c1222" rot={[Math.PI / 2, 0, 0]} rough={0.2} />
          <Glow room="outside" color="#2f8bff" power={3} position={[0, 0.02, 0.478]}><sphereGeometry args={[0.035, 14, 10]} /></Glow>
          <Glow room="outside" color="#ff2a2a" power={7} blink={5} position={[0.08, 0.09, 0.442]}><sphereGeometry args={[0.014, 10, 8]} /></Glow>
          <mesh position={[0, 0.02, 1.75]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.75, 2.5, 36, 1, true]} />
            <meshBasicMaterial ref={beam} color="#5cc8ff" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

const WATER = [[5.62, 0.72, 0.75], [5.62, 1.5, 0.75], [4.75, 1.5, 0.75], [4.75, 6.3, 0.75], [3.2, 6.3, 0.75], [3.2, 6.3, 0.2]];
function Motor() {
  const shake = useRef(null);
  const wheel = useRef(null);
  useFrame(({ clock }, dt) => {
    shake.current.position.y = Math.sin(clock.elapsedTime * 48) * 0.004 * levels.outside;
    wheel.current.rotation.z += Math.min(dt, 0.05) * 14 * levels.outside;
  });
  return (
    <group>
      <Box p={[5.85, 0.1, 1]} s={[1.5, 0.12, 0.95]} c="#b4bccb" r={0.03} />
      <group ref={shake}>
        <Rod p={[6, 0.45, 1]} r={0.26} h={0.72} c="#2f6bff" rot={[0, 0, Math.PI / 2]} rough={0.35} seg={32} />
        {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[5.75 + i * 0.125, 0.45, 1]} rotation={[0, Math.PI / 2, 0]} material={paint("#1d4fd0", 0.4)}><torusGeometry args={[0.27, 0.018, 8, 32]} /></mesh>)}
        <Box p={[6.05, 0.75, 1]} s={[0.32, 0.16, 0.24]} c="#ffc21a" r={0.03} />
        <Rod p={[5.62, 0.45, 1]} r={0.31} h={0.2} c="#e8543f" rot={[Math.PI / 2, 0, 0]} rough={0.4} seg={32} />
        <group ref={wheel} position={[5.62, 0.45, 1.12]}>
          {[0, 1, 2].map((i) => <Box key={i} p={[0, 0, 0]} s={[0.42, 0.06, 0.03]} c="#fff4e0" rot={[0, 0, (i * Math.PI) / 3]} r={0.01} />)}
        </group>
      </group>
      <LiveWire points={WATER} room="outside" color="#1f8bff" pulse="#9fe4ff" count={9} speed={0.11} radius={0.045} />
      <RoomLight room="outside" p={[6.4, 2.6, 2.4]} power={8} color="#bfe0ff" distance={5} />
    </group>
  );
}

function Tree({ p, s = 1 }) {
  return (
    <group position={p} scale={s}>
      <Rod p={[0, 0.5, 0]} r={0.09} r2={0.13} h={1} c="#6b3d22" />
      <Ball p={[0, 1.4, 0]} r={0.6} c="#1f8f5b" /><Ball p={[0.35, 1.15, 0.2]} r={0.4} c="#2fae6c" /><Ball p={[-0.34, 1.2, 0.12]} r={0.42} c="#26a063" /><Ball p={[0.05, 1.8, 0.05]} r={0.4} c="#3cc07c" />
    </group>
  );
}

const SUPPLY = [[-6.7, 4.85, 0.6], [-6, 4.15, 0.9], [-5.2, 4.2, 1.3], [-4.55, 4.75, 1.68]];
const MAIN = [[-4.55, 4.75, 1.68], [-4.55, 2.75, 1.68], [0.5, 2.75, 1.68]];
const RIGHT = [[0.5, 2.75, 1.68], [4.55, 2.75, 1.68], [4.55, 5.35, 1.68], [-4.4, 5.35, 1.68]];
const UP = [[-0.5, 2.75, 1.68], [-0.5, 5.35, 1.68]];
const DOWN = [[1.5, 2.75, 1.68], [1.5, 0.2, 1.68]];

function Street() {
  return (
    <group>
      <group position={[-6.7, 0, 0.6]}>
        <Rod p={[0, 2.6, 0]} r={0.07} r2={0.11} h={5.2} c="#8d96a8" />
        <Box p={[0, 4.75, 0]} s={[1.2, 0.09, 0.09]} c="#8d96a8" r={0.02} />
        {[-0.5, 0, 0.5].map((x) => <Rod key={x} p={[x, 4.88, 0]} r={0.045} h={0.16} c="#e8543f" />)}
        <Box p={[0.55, 3.75, 0.12]} s={[1, 0.05, 0.05]} c="#8d96a8" />
        <Glow room="outside" color="#ffd08a" power={5} position={[1, 3.7, 0.12]} base="#fff1d6"><boxGeometry args={[0.34, 0.06, 0.16]} /></Glow>
      </group>
      <RoomLight room="outside" p={[-5.7, 3.3, 1.2]} power={9} color="#ffc987" distance={6} />
      <Tree p={[-6, 0, -1.9]} s={1.25} /><Tree p={[6.3, 0, -1.7]} s={1.4} /><Tree p={[-5.6, 0, 2.6]} s={0.62} />
      {[[-3.4, 2.5], [-2.7, 2.65], [2.6, 2.6], [3.3, 2.5], [4, 2.65]].map(([x, z], i) => <Ball key={i} p={[x, 0.2, z]} r={0.3} c={i % 2 ? "#2fae6c" : "#26a063"} />)}
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[0.4 + Math.sin(i) * 0.12, 0.03, 2.3 + i * 0.72]} s={[1.15, 0.07, 0.52]} c="#e8d3b4" r={0.03} />)}
    </group>
  );
}

export default function House({ onPick }) {
  const pick = (id) => ({
    onClick: (e) => {
      e.stopPropagation();
      if (e.delta < 6) onPick(id);
    },
    onPointerOver: (e) => {
      e.stopPropagation();
      document.body.style.cursor = "pointer";
    },
    onPointerOut: () => {
      document.body.style.cursor = "";
    },
  });
  return (
    <group>
      {/* island */}
      <mesh position={[0, -0.22, 0.4]} material={paint("#2fa866", 0.95)} receiveShadow><cylinderGeometry args={[8.7, 8.5, 0.44, 72]} /></mesh>
      <mesh position={[0, -1.15, 0.4]} material={paint("#5a3527", 0.95)}><cylinderGeometry args={[8.45, 6.2, 1.5, 72]} /></mesh>
      <mesh position={[0, -2.5, 0.4]} material={paint("#3f2620", 0.95)}><cylinderGeometry args={[6.2, 2.6, 1.3, 48]} /></mesh>
      {/* structure */}
      <Box p={[0, 0.06, 0]} s={[9.5, 0.18, 3.5]} c="#fff0d6" r={0.03} />
      <Box p={[0, 2.75, 0]} s={[9.24, 0.2, 3.3]} c="#fff0d6" r={0.02} />
      <Box p={[0, 5.35, 0]} s={[9.24, 0.2, 3.3]} c="#fff0d6" r={0.02} />
      <Box p={[0, 2.75, BACK - 0.14]} s={[9.24, 5.3, 0.1]} c="#e8543f" r={0.01} />
      {[-4.56, -0.5, 1.5, 4.56].map((x) => <Box key={x} p={[x, 2.75, 0]} s={[0.12, 5.3, 3.24]} c="#fff0d6" r={0.02} />)}

      <group {...pick("fan")}><Living /></group>
      <group {...pick("mcb")}><Utility /></group>
      <group {...pick("light")}><Kitchen /></group>
      <group {...pick("ac")}><Bedroom /></group>
      <group {...pick("geyser")}><Bath /></group>
      <group {...pick("wiring")}><Site /></group>
      <group {...pick("solar")}><Roof /></group>
      <group {...pick("motor")}><Motor /></group>
      <group {...pick("cctv")}><Camera /></group>
      <Street />

      <LiveWire points={SUPPLY} smooth count={2} speed={0.35} />
      <LiveWire points={MAIN} count={4} speed={0.16} />
      <LiveWire points={RIGHT} count={7} speed={0.07} />
      <LiveWire points={UP} count={2} speed={0.3} />
      <LiveWire points={DOWN} count={2} speed={0.3} />
    </group>
  );
}
