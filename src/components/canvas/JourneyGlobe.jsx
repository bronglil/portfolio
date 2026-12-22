import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";

const countries = feature(world, world.objects.countries).features;

const TEX_W = 2048;
const TEX_H = 1024;
const ACCENT = "#915EFF";
const TEAL = "#2dd4bf";
const HOME = "#10b981";

// Same lat/lon → 3D mapping as THREE.SphereGeometry's UVs, so markers sit
// exactly on the painted map.
export const latLonToVec3 = (lat, lon, r = 1) => {
  const phi = ((lon + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;
  return new THREE.Vector3(
    -r * Math.cos(phi) * Math.sin(theta),
    r * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta)
  );
};

// Paint the world onto an equirectangular canvas. Each ring is "unwrapped" so it
// never jumps across the date line, then drawn three times (shifted a map width
// left and right) so shapes crossing ±180° still render correctly.
const drawRing = (ctx, ring, shift) => {
  let prev = null;
  let offset = 0;
  ring.forEach(([lon, lat], i) => {
    if (prev !== null) {
      if (lon - prev > 180) offset -= 360;
      else if (prev - lon > 180) offset += 360;
    }
    prev = lon;
    const x = ((lon + offset + 180) / 360) * TEX_W + shift;
    const y = ((90 - lat) / 180) * TEX_H;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
};

const paintCountry = (ctx, f) => {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  ctx.beginPath();
  [-TEX_W, 0, TEX_W].forEach((shift) =>
    polys.forEach((poly) => poly.forEach((ring) => drawRing(ctx, ring, shift)))
  );
};

const paintMap = (ctx, visited, activeId, homeId) => {
  ctx.fillStyle = "#0b0a24";
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // faint graticule
  ctx.strokeStyle = "rgba(145, 94, 255, 0.10)";
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = ((lon + 180) / 360) * TEX_W;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, TEX_H); ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * TEX_H;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(TEX_W, y); ctx.stroke();
  }

  countries.forEach((f) => {
    if (!f.geometry) return;
    paintCountry(ctx, f);
    ctx.fillStyle =
      f.id === homeId ? HOME : f.id === activeId ? ACCENT : visited.has(f.id) ? "#4c3a8a" : "#1f1b45";
    ctx.fill("evenodd");
    const strong = f.id === activeId || f.id === homeId;
    ctx.strokeStyle = f.id === homeId ? "#d1fae5" : f.id === activeId ? "#e9d5ff" : "rgba(170, 166, 195, 0.35)";
    ctx.lineWidth = strong ? 2.5 : 1;
    ctx.stroke();
  });
};

const shortestAngle = (from, to) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return from + d;
};

const Marker = ({ lat, lon, active }) => {
  const ring = useRef();
  const pos = useMemo(() => latLonToVec3(lat, lon, 1.005), [lat, lon]);
  const quat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()),
    [pos]
  );
  useFrame(({ clock }) => {
    if (!ring.current) return;
    const t = (clock.getElapsedTime() % 1.6) / 1.6;
    ring.current.scale.setScalar(1 + t * 2.2);
    ring.current.material.opacity = active ? 0.9 * (1 - t) : 0;
  });
  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <circleGeometry args={[active ? 0.028 : 0.018, 24]} />
        <meshBasicMaterial color={active ? "#ffffff" : TEAL} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.03, 0.038, 32]} />
        <meshBasicMaterial color={TEAL} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// spin: turn slowly on its own (hero / contact background) instead of
// following the active stop.
// "I'm here" pin: green, pulsing, with a label that stays readable.
const HomePin = ({ home }) => {
  const ring = useRef();
  const pos = useMemo(() => latLonToVec3(home.lat, home.lon, 1.006), [home]);
  const quat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()),
    [pos]
  );
  useFrame(({ clock }) => {
    if (!ring.current) return;
    const t = (clock.getElapsedTime() % 1.4) / 1.4;
    ring.current.scale.setScalar(1 + t * 3);
    ring.current.material.opacity = 0.95 * (1 - t);
  });
  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <circleGeometry args={[0.032, 32]} />
        <meshBasicMaterial color={HOME} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.034, 0.044, 40]} />
        <meshBasicMaterial color={HOME} transparent side={THREE.DoubleSide} />
      </mesh>
      <Html position={[0, 0.07, 0.02]} center zIndexRange={[20, 0]}>
        <div className="whitespace-nowrap rounded-full bg-emerald-500 text-white text-[12px] sm:text-[13px] font-semibold px-3 py-1 shadow-lg shadow-emerald-500/40">
          I'm here · {home.label}
        </div>
      </Html>
    </group>
  );
};

const Globe = ({ stops, activeIndex, spin, home }) => {
  const group = useRef();
  const active = home || (spin ? null : stops[activeIndex]);
  // The stop before this one in time (stops are listed newest first).
  const previous = spin || home ? null : stops[activeIndex + 1];

  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = TEX_W;
    c.height = TEX_H;
    return c;
  }, []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 8;
    return t;
  }, [canvas]);

  useEffect(() => {
    const visited = new Set((spin ? stops : stops.slice(activeIndex)).map((s) => s.countryId));
    paintMap(canvas.getContext("2d"), visited, home ? null : active ? active.countryId : null, home ? home.countryId : null);
    texture.needsUpdate = true;
  }, [activeIndex, active, spin, home, stops, canvas, texture]);

  useEffect(() => () => texture.dispose(), [texture]);

  // Turn the globe so the active location faces the camera, slightly from above.
  const target = useMemo(() => {
    if (!active) return null;
    const v = latLonToVec3(active.lat, active.lon);
    return { y: Math.atan2(-v.x, v.z), x: (active.lat * Math.PI) / 180 * 0.85 };
  }, [active]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (!target) {
      g.rotation.y += delta * 0.12;
      g.rotation.x += (0.35 - g.rotation.x) * 0.05;
      return;
    }
    const k = 1 - Math.exp(-delta * 3);
    const sway = home ? Math.sin(performance.now() / 2400) * 0.25 : 0;
    g.rotation.y += (shortestAngle(g.rotation.y, target.y + sway) - g.rotation.y) * k;
    g.rotation.x += (target.x - g.rotation.x) * k;
  });

  const arc = useMemo(() => {
    if (!previous) return null;
    const a = latLonToVec3(previous.lat, previous.lon, 1.01);
    const b = latLonToVec3(active.lat, active.lon, 1.01);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const lift = 1.25 + a.distanceTo(b) * 0.35;
    return { a, b, mid: mid.normalize().multiplyScalar(lift) };
  }, [previous, active]);

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <meshStandardMaterial map={texture} roughness={0.85} metalness={0.05} />
      </mesh>
      {stops.map((s, i) => (
        <Marker key={s.city} lat={s.lat} lon={s.lon} active={!spin && !home && i === activeIndex} />
      ))}
      {home && <HomePin home={home} />}
      {arc && (
        <QuadraticBezierLine
          key={`${previous.city}-${active.city}`}
          start={arc.a}
          end={arc.b}
          mid={arc.mid}
          color={TEAL}
          lineWidth={2.5}
          dashed
          dashScale={40}
          gapSize={0.6}
        />
      )}
    </group>
  );
};

const Atmosphere = () => (
  <mesh scale={1.12}>
    <sphereGeometry args={[1, 64, 64]} />
    <meshBasicMaterial color={ACCENT} transparent opacity={0.08} side={THREE.BackSide} />
  </mesh>
);

const JourneyGlobe = ({ stops, activeIndex = 0, spin = false, home = null }) => (
  <Canvas camera={{ position: [0, 0, 3.1], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={1.1} />
    <directionalLight position={[2, 2, 3]} intensity={1.4} />
    <Suspense fallback={null}>
      <Globe stops={stops} activeIndex={activeIndex} spin={spin} home={home} />
      <Atmosphere />
    </Suspense>
  </Canvas>
);

export default JourneyGlobe;
