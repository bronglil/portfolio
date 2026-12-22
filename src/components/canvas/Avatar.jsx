import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// A stylised 3D character based on Sajid's look (swept-up dark hair, full
// beard, white shirt, navy jacket). The head and eyes follow the cursor
// anywhere on the page, the shoulders follow a little, and the character
// breathes and blinks on its own. Built from simple shapes, so no model file
// has to be downloaded.

const SKIN = "#c8936f";
const SKIN_DARK = "#ad7552";
const HAIR = "#15100c";
const BEARD = "#33241b";
const JACKET = "#1c2233";
const SHIRT = "#f2f2f2";

// Pointer position in -1..1, shared by every frame; touch works too.
const usePointer = () => {
  const p = useRef({ x: 0, y: 0, active: false });
  useEffect(() => {
    const move = (e) => {
      const t = e.touches ? e.touches[0] : e;
      if (!t) return;
      p.current.x = (t.clientX / window.innerWidth) * 2 - 1;
      p.current.y = -((t.clientY / window.innerHeight) * 2 - 1);
      p.current.active = true;
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("touchmove", move);
    };
  }, []);
  return p;
};

const mat = (color, rough = 0.55) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 });

const Eye = ({ x, irisRef, lidRef }) => (
  <group position={[x, 0.16, 0.8]} rotation={[0, x * 0.35, 0]}>
    {/* almond-shaped white */}
    <mesh scale={[0.135, 0.075, 0.07]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#f7f4ee" roughness={0.3} />
    </mesh>
    <group ref={irisRef}>
      <mesh position={[0, 0, 0.055]} scale={[0.066, 0.066, 0.025]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#3a2417" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.072]} scale={[0.033, 0.033, 0.015]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#060403" roughness={0.2} />
      </mesh>
      <mesh position={[0.022, 0.024, 0.082]} scale={0.011}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
    {/* upper lid crease, always visible, gives the almond look */}
    <mesh position={[0, 0.06, 0.02]} scale={[0.15, 0.03, 0.07]}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial color={SKIN_DARK} roughness={0.6} />
    </mesh>
    {/* eyelid used for blinking */}
    <mesh ref={lidRef} position={[0, 0.02, 0.02]} scale={[0.145, 0.001, 0.08]}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial color={SKIN_DARK} roughness={0.6} />
    </mesh>
  </group>
);

const Character = ({ pointer }) => {
  const body = useRef();
  const head = useRef();
  const irisL = useRef();
  const irisR = useRef();
  const lidL = useRef();
  const lidR = useRef();
  const blink = useRef({ next: 2.5, t: -1 });
  const m = useMemo(
    () => ({
      skin: mat(SKIN, 0.6),
      hair: mat(HAIR, 0.8),
      beard: new THREE.MeshStandardMaterial({ color: BEARD, roughness: 1, transparent: true, opacity: 0.82 }),
      jacket: mat(JACKET, 0.7),
      shirt: mat(SHIRT, 0.5),
      lip: mat("#8f4f45", 0.5),
    }),
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const p = pointer.current;
    // gentle idle sway when nobody is moving the mouse (e.g. phones)
    const tx = p.active ? p.x : Math.sin(t * 0.5) * 0.35;
    const ty = p.active ? p.y : Math.sin(t * 0.35) * 0.15;
    const k = 1 - Math.exp(-delta * 6);

    if (head.current) {
      head.current.rotation.y += (tx * 0.6 - head.current.rotation.y) * k;
      head.current.rotation.x += (-ty * 0.35 - head.current.rotation.x) * k;
      head.current.rotation.z += (-tx * 0.06 - head.current.rotation.z) * k;
    }
    if (body.current) {
      body.current.rotation.y += (tx * 0.18 - body.current.rotation.y) * k;
      body.current.position.y = -1.95 + Math.sin(t * 1.6) * 0.025; // breathing
    }
    for (const iris of [irisL.current, irisR.current]) {
      if (!iris) continue;
      iris.position.x += (tx * 0.045 - iris.position.x) * k;
      iris.position.y += (ty * 0.02 - iris.position.y) * k;
    }
    // blink every few seconds
    const b = blink.current;
    if (t > b.next && b.t < 0) b.t = 0;
    let open = 1;
    if (b.t >= 0) {
      b.t += delta;
      const d = 0.16;
      open = b.t < d ? 1 - b.t / d : b.t < 2 * d ? (b.t - d) / d : 1;
      if (b.t >= 2 * d) {
        b.t = -1;
        b.next = t + 2.5 + Math.random() * 3;
      }
    }
    for (const lid of [lidL.current, lidR.current]) {
      if (lid) lid.scale.y = 0.001 + (1 - open) * 0.085;
    }
  });

  return (
    <group ref={body} position={[0, -1.95, 0]}>
      {/* shoulders and jacket */}
      <mesh material={m.jacket} position={[0, -0.95, -0.05]} scale={[1.85, 1.05, 1.0]}>
        <sphereGeometry args={[1, 48, 48]} />
      </mesh>
      {/* shirt V and collar */}
      <mesh material={m.shirt} position={[0, -0.12, 0.62]} rotation={[0.25, 0, Math.PI]} scale={[0.42, 0.62, 0.18]}>
        <coneGeometry args={[1, 1, 3]} />
      </mesh>
      <mesh material={m.jacket} position={[-0.3, -0.2, 0.72]} rotation={[0.2, 0.15, 0.55]} scale={[0.16, 0.7, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      <mesh material={m.jacket} position={[0.3, -0.2, 0.72]} rotation={[0.2, -0.15, -0.55]} scale={[0.16, 0.7, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      {/* neck */}
      <mesh material={m.skin} position={[0, 0.25, 0.05]}>
        <cylinderGeometry args={[0.36, 0.42, 0.7, 32]} />
      </mesh>

      <group ref={head} position={[0, 1.32, 0.05]}>
        {/* head: long oval */}
        <mesh material={m.skin} scale={[0.8, 1.08, 0.86]}>
          <sphereGeometry args={[1, 64, 64]} />
        </mesh>
        {/* cheekbones */}
        <mesh material={m.skin} position={[-0.4, 0.0, 0.5]} scale={[0.2, 0.15, 0.2]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh material={m.skin} position={[0.4, 0.0, 0.5]} scale={[0.2, 0.15, 0.2]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        {/* ears */}
        <mesh material={m.skin} position={[-0.8, 0.02, -0.02]} scale={[0.13, 0.25, 0.11]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh material={m.skin} position={[0.8, 0.02, -0.02]} scale={[0.13, 0.25, 0.11]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        {/* hair: short sides, neat top swept up and back (no big volume) */}
        <mesh material={m.hair} position={[0, 0.3, -0.06]} scale={[0.82, 0.86, 0.87]}>
          <sphereGeometry args={[1, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.4]} />
        </mesh>
        <mesh material={m.hair} position={[-0.04, 0.9, 0.22]} rotation={[0.45, 0.05, 0.08]} scale={[0.6, 0.16, 0.46]}>
          <sphereGeometry args={[1, 40, 40]} />
        </mesh>
        <mesh material={m.hair} position={[0.16, 0.93, 0.32]} rotation={[0.6, 0, -0.3]} scale={[0.3, 0.11, 0.3]}>
          <sphereGeometry args={[1, 32, 32]} />
        </mesh>
        <mesh material={m.hair} position={[-0.72, 0.48, -0.15]} scale={[0.06, 0.2, 0.44]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh material={m.hair} position={[0.72, 0.48, -0.15]} scale={[0.06, 0.2, 0.44]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        {/* eyebrows: thick and straight */}
        <RoundedBox args={[0.32, 0.07, 0.07]} radius={0.03} material={m.hair} position={[-0.27, 0.36, 0.79]} rotation={[0, 0.3, 0.06]} />
        <RoundedBox args={[0.32, 0.07, 0.07]} radius={0.03} material={m.hair} position={[0.27, 0.36, 0.79]} rotation={[0, -0.3, -0.06]} />
        {/* eyes */}
        <Eye x={-0.27} irisRef={irisL} lidRef={lidL} />
        <Eye x={0.27} irisRef={irisR} lidRef={lidR} />
        {/* nose: long and straight, with a rounded tip */}
        <mesh material={m.skin} position={[0, 0.02, 0.86]} rotation={[0.15, 0, 0]} scale={[0.075, 0.26, 0.11]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh material={m.skin} position={[0, -0.17, 0.93]} scale={[0.1, 0.085, 0.09]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh material={m.skin} position={[-0.07, -0.2, 0.87]} scale={[0.055, 0.045, 0.05]}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        <mesh material={m.skin} position={[0.07, -0.2, 0.87]} scale={[0.055, 0.045, 0.05]}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        {/* light, short beard: a thin layer that hugs the jaw and chin */}
        <mesh material={m.beard} scale={[0.825, 1.1, 0.885]}>
          <sphereGeometry args={[1, 64, 64, 0, Math.PI * 2, Math.PI * 0.61, Math.PI * 0.39]} />
        </mesh>
        <mesh material={m.beard} position={[0, -0.93, 0.36]} scale={[0.25, 0.14, 0.2]}>
          <sphereGeometry args={[1, 32, 32]} />
        </mesh>
        {/* thin sideburns */}
        <mesh material={m.beard} position={[-0.7, -0.05, 0.12]} rotation={[0, 0.45, 0]} scale={[0.03, 0.32, 0.16]}>
          <sphereGeometry args={[1, 20, 20]} />
        </mesh>
        <mesh material={m.beard} position={[0.7, -0.05, 0.12]} rotation={[0, -0.45, 0]} scale={[0.03, 0.32, 0.16]}>
          <sphereGeometry args={[1, 20, 20]} />
        </mesh>
        {/* short moustache */}
        <mesh material={m.beard} position={[0, -0.3, 0.855]} scale={[0.22, 0.04, 0.05]}>
          <sphereGeometry args={[1, 32, 32]} />
        </mesh>
        {/* thin lines joining the moustache to the beard */}
        <mesh material={m.beard} position={[-0.2, -0.43, 0.78]} rotation={[0, 0.3, 0.2]} scale={[0.035, 0.11, 0.04]}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        <mesh material={m.beard} position={[0.2, -0.43, 0.78]} rotation={[0, -0.3, -0.2]} scale={[0.035, 0.11, 0.04]}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        {/* lips, in front of the beard */}
        <mesh material={m.lip} position={[0, -0.4, 0.83]} scale={[0.15, 0.04, 0.05]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh material={m.lip} position={[0, -0.45, 0.81]} scale={[0.13, 0.045, 0.05]}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
      </group>
    </group>
  );
};

const Avatar = () => {
  const pointer = usePointer();
  return (
    <Canvas camera={{ position: [0, 0.05, 8.6], fov: 30 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.5, 3, 4]} intensity={1.25} />
      {/* teal rim light from behind, like the reference */}
      <pointLight position={[0, 1.2, -3]} intensity={18} distance={9} color="#2dd4bf" />
      <pointLight position={[-3, 0.5, 1.5]} intensity={4} distance={8} color="#c4b5fd" />
      <Character pointer={pointer} />
    </Canvas>
  );
};

export default Avatar;
