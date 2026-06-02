import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, Torus, Environment, Points, PointMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

/* ---------- Shader gradient backdrop (sui.io style) ---------- */
const bgVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const bgFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;

  // Cheap 2D noise
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0,0.0));
    float c = hash(i + vec2(0.0,1.0));
    float d = hash(i + vec2(1.0,1.0));
    vec2 u = f*f*(3.0-2.0*f);
    return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
  }

  void main() {
    vec2 uv = vUv;
    vec2 m = uMouse * 0.5;
    float t = uTime * 0.06;

    // Flowing aurora field
    float n = noise(uv * 3.0 + vec2(t, -t) + m);
    n += 0.5 * noise(uv * 6.0 - vec2(t * 1.4, t));
    n += 0.25 * noise(uv * 12.0 + vec2(t * 2.0, -t * 1.7));
    n /= 1.75;

    vec3 deep    = vec3(0.04, 0.04, 0.10);
    vec3 indigo  = vec3(0.20, 0.16, 0.55);
    vec3 violet  = vec3(0.55, 0.32, 0.95);
    vec3 cyan    = vec3(0.20, 0.78, 0.95);

    vec3 col = mix(deep, indigo, smoothstep(0.2, 0.7, n));
    col = mix(col, violet, smoothstep(0.55, 0.85, n));
    col = mix(col, cyan, smoothstep(0.78, 0.95, n) * 0.6);

    // Vignette
    float d = distance(uv, vec2(0.5));
    col *= smoothstep(0.95, 0.2, d);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function ShaderBackdrop({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0, 0) } }),
    [],
  );
  useFrame((state) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value = state.clock.elapsedTime;
    mat.current.uniforms.uMouse.value.set(mouse.current.x, mouse.current.y);
  });
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={bgVertex}
        fragmentShader={bgFragment}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ---------- Particle field ---------- */
function Starfield({ count = 1200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#a5b4fc"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

/* ---------- Hero geometry ---------- */
function MorphBlob() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <Icosahedron ref={ref} args={[1.5, 8]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={0.5}
          roughness={0.08}
          metalness={0.95}
          distort={0.55}
          speed={1.8}
        />
      </Icosahedron>
    </Float>
  );
}

function OrbitingRings() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = state.clock.elapsedTime * 0.1;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
  });
  return (
    <group ref={group}>
      <Torus args={[2.4, 0.012, 16, 160]} rotation={[Math.PI / 2.2, 0, 0]}>
        <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={1.4} toneMapped={false} />
      </Torus>
      <Torus args={[2.9, 0.008, 16, 160]} rotation={[Math.PI / 1.8, 0.4, 0]}>
        <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1.2} toneMapped={false} />
      </Torus>
      <Torus args={[3.4, 0.006, 16, 160]} rotation={[Math.PI / 3, -0.3, 0]}>
        <meshStandardMaterial color="#818cf8" emissive="#4f46e5" emissiveIntensity={0.9} toneMapped={false} />
      </Torus>
    </group>
  );
}

/* ---------- Camera parallax (mouse + scroll) ---------- */
function CameraRig({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  const scrollY = useRef(0);
  useFrame(() => {
    scrollY.current = typeof window !== "undefined" ? window.scrollY : 0;
    const sn = Math.min(scrollY.current / 800, 1);
    const targetX = mouse.current.x * 0.6;
    const targetY = -mouse.current.y * 0.4 + sn * 0.8;
    const targetZ = 5 + sn * 2.2;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function Scene3D() {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mouse.current.x = x;
    mouse.current.y = y;
  };

  return (
    <div className="h-full w-full" onPointerMove={handlePointer}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ShaderBackdrop mouse={mouse} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#a78bfa" />
          <pointLight position={[-5, -3, -3]} intensity={2.2} color="#22d3ee" />
          <pointLight position={[3, -2, 4]} intensity={1.6} color="#ec4899" />
          <Starfield />
          <MorphBlob />
          <OrbitingRings />
          <Environment preset="night" />
          <CameraRig mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}
