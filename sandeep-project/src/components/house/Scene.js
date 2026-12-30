"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor, Sparkles, Stars } from "@react-three/drei";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import House from "./House";
import { ROOMS, STOPS, levels, stage } from "./state";

const FOV = 30;
const HALF = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const ease = (t) => t * t * (3 - 2 * t);

function skyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 512;
  const g = canvas.getContext("2d");
  const sky = g.createLinearGradient(0, 0, 0, 512);
  [[0, "#0a1a5c"], [0.3, "#1b3fa8"], [0.55, "#3f78d8"], [0.72, "#e58a9a"], [0.86, "#ffa264"], [1, "#ffd28a"]].forEach(([at, c]) => sky.addColorStop(at, c));
  g.fillStyle = sky;
  g.fillRect(0, 0, 16, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const newMemory = () => ({
  target: new THREE.Vector3(0, 3, 0),
  dir: new THREE.Vector3(),
  dist: 0,
  light: 0,
  started: false,
  a: new THREE.Vector3(),
  b: new THREE.Vector3(),
});

function Director() {
  const sky = useMemo(() => skyTexture(), []);
  const hemi = useRef(null);
  const memory = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { camera, size, clock } = state;
    memory.current ??= newMemory();
    const look = memory.current;

    // power: rooms come on one after another
    const index = Math.min(STOPS.length - 1, Math.max(0, Math.round(stage.progress)));
    const active = STOPS[index].room;
    const since = (performance.now() - stage.powerAt) / 1000;
    ROOMS.forEach((room, i) => {
      const on = stage.power && since > i * 0.17;
      const goal = on ? (!active || active === room ? 1 : 0.32) : 0;
      levels[room] = THREE.MathUtils.damp(levels[room], goal, on ? 7 : 12, dt);
    });
    look.light = THREE.MathUtils.damp(look.light, stage.power ? 1 : 0, 3, dt);
    hemi.current.intensity = 0.4 + look.light * 1.15;
    state.scene.backgroundIntensity = 0.16 + look.light * 0.62;

    // camera: rest at each stop, glide between them
    const p = THREE.MathUtils.clamp(stage.progress, 0, STOPS.length - 1);
    const i = Math.min(Math.floor(p), STOPS.length - 2);
    const t = ease(THREE.MathUtils.clamp((p - i - 0.22) / 0.56, 0, 1));
    const from = STOPS[i];
    const to = STOPS[i + 1];
    const wide = size.width > 860;
    const aspect = size.width / size.height;
    const useW = wide ? 0.56 : 0.98;
    const useH = wide ? 0.84 : 0.46;
    const reach = (s) => Math.max(s.w / (2 * HALF * aspect * useW), s.h / (2 * HALF * useH));

    look.a.fromArray(from.target).lerp(look.b.fromArray(to.target), t);
    const targetGoal = look.a.clone();
    const distGoal = THREE.MathUtils.lerp(reach(from), reach(to), t) + Math.sin(t * Math.PI) * 1.6;
    if (!look.started) {
      look.started = true;
      look.target.copy(targetGoal);
      look.dir.set(-1.6, 0.9, 1).normalize();
      look.dist = stage.calm ? distGoal : distGoal * 1.7;
    }
    const pull = stage.calm ? 60 : 3.4;
    look.target.x = THREE.MathUtils.damp(look.target.x, targetGoal.x, pull, dt);
    look.target.y = THREE.MathUtils.damp(look.target.y, targetGoal.y, pull, dt);
    look.target.z = THREE.MathUtils.damp(look.target.z, targetGoal.z, pull, dt);
    look.dist = THREE.MathUtils.damp(look.dist, distGoal, stage.calm ? 60 : 2.4, dt);

    const overview = active ? 0.35 : 1;
    const drift = stage.calm ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.16 * overview + stage.pointerX * 0.3 * overview;
    look.b.fromArray(to.from);
    const dirGoal = look.a.fromArray(from.from).lerp(look.b, t);
    dirGoal.x += drift;
    dirGoal.y += stage.calm ? 0 : stage.pointerY * 0.08 * overview;
    dirGoal.normalize();
    look.dir.x = THREE.MathUtils.damp(look.dir.x, dirGoal.x, stage.calm ? 60 : 2.6, dt);
    look.dir.y = THREE.MathUtils.damp(look.dir.y, dirGoal.y, stage.calm ? 60 : 2.6, dt);
    look.dir.z = THREE.MathUtils.damp(look.dir.z, dirGoal.z, stage.calm ? 60 : 2.6, dt);

    camera.position.copy(look.dir).normalize().multiplyScalar(look.dist).add(look.target);
    camera.lookAt(look.target);
    // leave room for the text: beside the house on wide screens, below it on phones
    camera.setViewOffset(size.width, size.height, wide ? -size.width * 0.19 : 0, wide ? 0 : size.height * 0.17, size.width, size.height);
  }, -1);

  return (
    <>
      <primitive object={sky} attach="background" />
      <hemisphereLight ref={hemi} args={["#7fa8ff", "#3a2a3f", 0.45]} />
    </>
  );
}

function Ready({ onReady }) {
  const frames = useRef(0);
  useFrame(({ gl }) => {
    frames.current += 1;
    if (frames.current === 4) {
      // nothing that casts a shadow moves far, so one shadow pass is enough
      gl.shadowMap.autoUpdate = false;
      onReady();
    }
  });
  return null;
}

export default function Scene({ active, onPick, onReady }) {
  const [quality, setQuality] = useState(1);
  return (
    <Canvas
      shadows="percentage"
      camera={{ fov: FOV, near: 0.5, far: 220, position: [-20, 12, 30] }}
      dpr={quality ? [1, 1.6] : 1}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <PerformanceMonitor bounds={() => [26, 55]} onDecline={() => setQuality(0)} />
      <Director />
      <directionalLight position={[-7, 13, 10]} intensity={0.95} color="#a9c4ff" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-11, 11, 11, -11, 1, 40]} />
      </directionalLight>
      <House onPick={onPick} />
      <Stars radius={70} depth={30} count={1400} factor={4} saturation={0} fade speed={0.6} />
      <Sparkles position={[0, 2.4, 3]} scale={[16, 4, 5]} count={40} size={3} speed={0.35} color="#ffd98a" />
      <Ready onReady={onReady} />
      {quality === 1 && (
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.95} luminanceSmoothing={0.25} radius={0.72} />
          <Vignette offset={0.25} darkness={0.38} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
