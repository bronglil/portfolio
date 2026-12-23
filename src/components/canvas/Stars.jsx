import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import { useTheme } from "../../theme";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = ({ color, ...props }) => {
  const ref = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(5001), { radius: 1.2 }));

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color={color}
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = ({ visible = true }) => {
  const color = useTheme().theme === "dark" ? "#f272c8" : "#6838d6";
  return (
      <Canvas frameloop={visible ? "always" : "never"} camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Stars color={color} />
        </Suspense>

        <Preload all />
      </Canvas>
  );
};

export default StarsCanvas;
