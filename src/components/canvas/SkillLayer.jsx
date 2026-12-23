import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Decal } from "@react-three/drei";
import * as THREE from "three";

import { useTheme } from "../../theme";

// Light enough in both modes for dark brand logos; deeper on the light page so
// the balls stand out from their cards.
const BALL = { dark: "#eceef3", light: "#d3d9e2" };

// One screen-sized WebGL layer draws every skill logo. Each logo has an HTML
// placeholder inside its skill card (data-skill-anchor); every frame the ball
// is moved onto its placeholder, so the logos sit inside the right cards and
// scroll with them, while the page only needs one 3D canvas for all of them.

const logoTexture = (icon) => {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const pad = 30;
  const scale = (size - pad * 2) / 24;
  if (icon.path) {
    ctx.translate(pad, pad);
    ctx.scale(scale, scale);
    ctx.fillStyle = `#${icon.hex}`;
    ctx.fill(new Path2D(icon.path));
  } else {
    // no brand logo: a short tag (e.g. "ML", "NLP") sized to fit the ball face
    const text = icon.tag;
    let fs = 120;
    ctx.font = `800 ${fs}px Poppins, Arial, sans-serif`;
    while (ctx.measureText(text).width > size * 0.72 && fs > 30) {
      fs -= 4;
      ctx.font = `800 ${fs}px Poppins, Arial, sans-serif`;
    }
    ctx.fillStyle = `#${icon.hex}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, size / 2, size / 2 + fs * 0.05);
  }
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  return t;
};

const Ball = ({ icon, anchor, hoveredRef, phase, color }) => {
  const group = useRef();
  const mesh = useRef();
  const { size } = useThree();
  const texture = useMemo(() => logoTexture(icon), [icon]);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    const m = mesh.current;
    if (!g || !m || !anchor) return;
    const r = anchor.getBoundingClientRect();
    const onScreen = r.bottom > -50 && r.top < size.height + 50 && r.width > 0;
    g.visible = onScreen;
    if (!onScreen) return;
    const t = clock.getElapsedTime();
    const radius = (Math.min(r.width, r.height) / 2) * 0.82;
    // CSS pixels → orthographic world units (origin in the centre, y up)
    g.position.set(r.left + r.width / 2 - size.width / 2, size.height / 2 - (r.top + r.height / 2) + Math.sin(t * 1.6 + phase) * radius * 0.06, 0);
    const hovered = hoveredRef.current === anchor;
    const target = radius * (hovered ? 1.18 : 1);
    const s = THREE.MathUtils.lerp(m.scale.x, target, 1 - Math.exp(-delta * 10));
    m.scale.setScalar(s);
    if (hovered) m.rotation.y += delta * 2.4;
    else {
      m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, Math.sin(t * 0.7 + phase) * 0.25, 1 - Math.exp(-delta * 4));
      m.rotation.x = Math.sin(t * 0.9 + phase) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={mesh} scale={0.001}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} polygonOffset polygonOffsetFactor={-5} flatShading />
        <Decal position={[0, 0, 1]} rotation={[0, 0, 0]} scale={1.05} map={texture} flatShading />
      </mesh>
    </group>
  );
};

const SkillLayer = ({ container, icons }) => {
  const color = BALL[useTheme().theme];
  const [anchors, setAnchors] = useState([]);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const hoveredRef = useRef(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    setAnchors([...root.querySelectorAll("[data-skill-anchor]")]);
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setStarted(true);
    });
    io.observe(root);
    // hover is tracked on the HTML placeholders (the canvas ignores the mouse)
    const over = (e) => {
      const a = e.target.closest("[data-skill-anchor]");
      hoveredRef.current = a || null;
    };
    const leave = () => (hoveredRef.current = null);
    root.addEventListener("pointerover", over);
    root.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      root.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", leave);
    };
  }, [container]);

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none"
      style={{ display: visible ? "block" : "none" }}
      aria-hidden="true"
    >
      {started && <Canvas
        orthographic
        camera={{ position: [0, 0, 500], zoom: 1, near: 0.1, far: 2000 }}
        dpr={[1, 2]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[0, 0, 500]} intensity={0.85} />
        <directionalLight position={[-300, 300, 400]} intensity={0.35} />
        <Suspense fallback={null}>
          {anchors.map((a, i) => {
            const icon = icons[a.dataset.skillAnchor];
            return icon ? <Ball key={a.dataset.skillAnchor + i} icon={icon} anchor={a} hoveredRef={hoveredRef} phase={i * 0.9} color={color} /> : null;
          })}
        </Suspense>
      </Canvas>}
    </div>
  );
};

export default SkillLayer;
