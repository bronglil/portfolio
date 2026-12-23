import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";

import { FLAGS, flagUrl } from "../../utils/flags";
import { isSmallDevice } from "../../utils/device";
import { useTheme } from "../../theme";

const countries = feature(world, world.objects.countries).features;

const TEX_W = 2048;
const TEX_H = 1024;
const COLOURS = {
  dark: { sea: "#17181b", land: "#33363c", visited: "#5d4b99", grid: "rgba(255, 255, 255, 0.06)", border: "rgba(190, 194, 204, 0.35)", route: "#2dd4bf", pulse: "#ffffff", halo: "#915EFF", light: 1 },
  light: { sea: "#d3d9de", land: "#98a1ad", visited: "#7c62d0", grid: "rgba(30, 32, 40, 0.07)", border: "rgba(255, 255, 255, 0.8)", route: "#0f766e", pulse: "#6838d6", halo: "#8a90a0", light: 0.62 },
};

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

// Paint a country as its flag, clipped to its borders.
const paintFlag = (ctx, f) => {
  const { draw, box: [west, east, north, south], rest } = FLAGS[f.id];
  const x = ((west + 180) / 360) * TEX_W;
  const y = ((90 - north) / 180) * TEX_H;
  ctx.save();
  ctx.clip("evenodd");
  ctx.fillStyle = rest;
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  ctx.translate(x, y);
  draw(ctx, ((east - west) / 360) * TEX_W, ((north - south) / 180) * TEX_H);
  ctx.restore();
};

// `flagged` countries show their flag; other `visited` ones are just lighter.
const paintMap = (ctx, visited, flagged, colours) => {
  ctx.fillStyle = colours.sea;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // faint graticule
  ctx.strokeStyle = colours.grid;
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
    const flag = flagged.has(f.id) && FLAGS[f.id];
    if (flag) paintFlag(ctx, f);
    else {
      ctx.fillStyle = visited.has(f.id) ? colours.visited : colours.land;
      ctx.fill("evenodd");
    }
    paintCountry(ctx, f);
    ctx.strokeStyle = flag ? "#ffffff" : colours.border;
    ctx.lineWidth = flag ? 2 : 1;
    ctx.stroke();
  });
};

const shortestAngle = (from, to) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return from + d;
};

const usePlacement = (lat, lon, r) => {
  const pos = useMemo(() => latLonToVec3(lat, lon, r), [lat, lon, r]);
  const quat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()),
    [pos]
  );
  return { position: pos, quaternion: quat };
};

const Marker = ({ lat, lon, color }) => (
  <group {...usePlacement(lat, lon, 1.005)}>
    <mesh>
      <circleGeometry args={[0.018, 24]} />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

// A flag planted on a place. The active one is bigger, pulses and has a label;
// flags on the far side of the globe are hidden.
// `behindText`: on phones the experience globe is a background, so its flags are
// left to the painted countries there.
const FlagPin = ({ lat, lon, countryId, label, active, behindText, pulse }) => {
  const group = useRef();
  const ring = useRef();
  const html = useRef();
  const placement = usePlacement(lat, lon, 1.006);
  const world = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock, camera }) => {
    if (group.current && html.current) {
      // The globe sits at the origin with radius 1: a point is in view when it
      // is on the camera's side of the horizon.
      group.current.getWorldPosition(world);
      html.current.style.opacity = world.dot(camera.position) > 1.12 ? 1 : 0;
    }
    if (ring.current) {
      const t = (clock.getElapsedTime() % 1.4) / 1.4;
      ring.current.scale.setScalar(1 + t * 1.8);
      ring.current.material.opacity = 0.95 * (1 - t);
    }
  });

  return (
    <group ref={group} {...placement}>
      <mesh>
        <circleGeometry args={[0.011, 32]} />
        <meshBasicMaterial color="#EF4135" side={THREE.DoubleSide} />
      </mesh>
      {active && (
        <mesh ref={ring}>
          <ringGeometry args={[0.034, 0.038, 48]} />
          <meshBasicMaterial color={pulse} transparent side={THREE.DoubleSide} />
        </mesh>
      )}
      {/* The foot of the pole sits exactly on the location. */}
      <Html zIndexRange={active ? [20, 11] : [10, 0]} style={{ pointerEvents: "none" }}>
        <div ref={html} className={`relative w-0 h-0 select-none transition-opacity duration-300 ${behindText ? "hidden lg:block" : ""}`} style={{ opacity: 0 }}>
          <div
            className="absolute left-0 bottom-0 origin-bottom-left transition-transform duration-500"
            style={{ transform: `scale(${active ? 1 : 0.55})` }}
          >
            <div className="absolute bottom-0 -left-[1.5px] w-[3px] h-[84px] rounded-full bg-gradient-to-b from-white to-slate-400" />
            <div
              className="flag-cloth absolute bottom-[38px] left-[1.5px] w-[66px] h-[44px]"
              style={{ "--flag": `url(${flagUrl(countryId)})` }}
              aria-hidden="true"
            />
          </div>
          {active && label && (
            <div className="absolute bottom-[92px] left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-white text-[#0b0a24] text-[12px] sm:text-[13px] font-semibold px-3 py-1 shadow-lg shadow-black/40">
              {label}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
};

// Three modes: `spin` turns slowly on its own (hero background), `home` stays
// on one place (contact), otherwise it follows the active stop (experience).
const Globe = ({ stops, activeIndex, spin, home, colours }) => {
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
    const visited = new Set(stops.map((s) => s.countryId));
    const flagged = spin ? new Set() : home ? new Set([home.countryId]) : visited;
    paintMap(canvas.getContext("2d"), visited, flagged, colours);
    texture.needsUpdate = true;
  }, [spin, home, stops, canvas, texture, colours]);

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
      {spin || home
        ? stops.map((s) => <Marker key={s.countryId} lat={s.lat} lon={s.lon} color={colours.route} />)
        : stops.map((s, i) => (
            <FlagPin
              key={s.countryId}
              lat={s.lat}
              lon={s.lon}
              countryId={s.countryId}
              label={s.city}
              active={i === activeIndex}
              behindText
              pulse={colours.pulse}
            />
          ))}
      {home && (
        <FlagPin lat={home.lat} lon={home.lon} countryId={home.countryId} label={`${home.here} · ${home.label}`} active pulse={colours.pulse} />
      )}
      {arc && (
        <QuadraticBezierLine
          key={`${previous.city}-${active.city}`}
          start={arc.a}
          end={arc.b}
          mid={arc.mid}
          color={colours.route}
          lineWidth={2.5}
          dashed
          dashScale={40}
          gapSize={0.6}
        />
      )}
    </group>
  );
};

const Atmosphere = ({ color }) => (
  <mesh scale={1.12}>
    <sphereGeometry args={[1, 64, 64]} />
    <meshBasicMaterial color={color} transparent opacity={0.08} side={THREE.BackSide} />
  </mesh>
);

const JourneyGlobe = ({ stops, activeIndex = 0, spin = false, home = null, visible = true }) => {
  const colours = COLOURS[useTheme().theme];
  return (
  <Canvas frameloop={visible ? "always" : "never"} camera={{ position: [0, 0, 3.1], fov: 45 }} dpr={isSmallDevice ? [1, 1.5] : [1, 2]} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={1.1 * colours.light} />
    <directionalLight position={[2, 2, 3]} intensity={1.4 * colours.light} />
    <Suspense fallback={null}>
      <Globe stops={stops} activeIndex={activeIndex} spin={spin} home={home} colours={colours} />
      <Atmosphere color={colours.halo} />
    </Suspense>
  </Canvas>
  );
};

export default JourneyGlobe;
