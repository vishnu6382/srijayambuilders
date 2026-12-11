import React, { Component, Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Sun, Sunset, Moon, Layers, Box, RotateCcw, Eye, ArrowUpDown } from 'lucide-react';

type BuildPhase = 'wireframe' | 'structure' | 'finished';
type LightingMode = 'daylight' | 'golden' | 'evening';

interface Hotspot {
  id: string;
  position: [number, number, number];
  title: string;
  spec: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'rcc',
    position: [-2.2, 1.35, 1.6],
    title: 'RCC Frame & Concrete',
    spec: 'UltraTech / Ramco / Chettinad Cement with Agni / Tata / JSW Steel',
  },
  {
    id: 'louvers',
    position: [1.65, 2.55, 1.72],
    title: 'Vertical Teak Louvers',
    spec: 'Architectural solar shading fins paired with Apex Ultima exterior finish',
  },
  {
    id: 'glazing',
    position: [-1.15, 2.5, 1.55],
    title: 'Glazed Balcony Bay',
    spec: 'UPVC / Ghana Teak windows with toughened glass balustrades',
  },
  {
    id: 'entrance',
    position: [-0.25, 0.72, 1.85],
    title: 'Main Teak Entrance',
    spec: 'First quality teak door (5×4 in frame) with LED step risers',
  },
];

interface VillaModelProps {
  phase: BuildPhase;
  lighting: LightingMode;
  exploded: boolean;
  showHotspots: boolean;
  activeHotspot: string | null;
  onSelectHotspot: (id: string | null) => void;
}

const VillaMesh: React.FC<VillaModelProps> = ({
  phase,
  lighting,
  exploded,
  showHotspots,
  activeHotspot,
  onSelectHotspot,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const firstFloorRef = useRef<THREE.Group>(null);
  const secondFloorRef = useRef<THREE.Group>(null);
  const roofRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);

  const isWire = phase === 'wireframe';
  const isRaw = phase === 'structure';
  const isDone = phase === 'finished';

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    if (groupRef.current) {
      groupRef.current.position.y = isWire
        ? Math.sin(state.clock.elapsedTime * 0.8) * 0.03
        : 0;
    }

    const lerpSpeed = 1 - Math.exp(-6 * dt);
    if (firstFloorRef.current) {
      const targetY = exploded ? 0.75 : 0;
      firstFloorRef.current.position.y +=
        (targetY - firstFloorRef.current.position.y) * lerpSpeed;
    }
    if (secondFloorRef.current) {
      const targetY = exploded ? 1.55 : 0;
      secondFloorRef.current.position.y +=
        (targetY - secondFloorRef.current.position.y) * lerpSpeed;
    }
    if (roofRef.current) {
      const targetY = exploded ? 2.35 : 0;
      roofRef.current.position.y += (targetY - roofRef.current.position.y) * lerpSpeed;
    }
    if (waterRef.current) {
      waterRef.current.position.y = 0.03 + Math.sin(state.clock.elapsedTime * 2) * 0.005;
    }
  });

  const wallColor = isRaw ? '#8D8A85' : '#FFFFFF';
  const slabColor = isRaw ? '#6F6C67' : '#EAEAE6';
  const brickColor = '#B0573E';
  const woodColor = '#8B4A27';
  const darkFrame = '#1D2422';
  const warmGlow = lighting === 'evening' ? 2.2 : lighting === 'golden' ? 1.3 : 0.45;

  return (
    <group ref={groupRef}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[15, 13]} />
        <meshStandardMaterial
          color={isWire ? '#0F3D34' : isRaw ? '#D5CFC6' : '#6F945B'}
          wireframe={isWire}
          roughness={0.92}
        />
      </mesh>

      {isDone && (
        <group position={[-2.35, 0.02, 2.35]}>
          <RoundedBox args={[2.1, 0.08, 1.35]} radius={0.02} receiveShadow>
            <meshStandardMaterial color="#4A4D52" roughness={0.6} />
          </RoundedBox>
          <mesh ref={waterRef} position={[0, 0.03, 0]}>
            <boxGeometry args={[1.9, 0.04, 1.15]} />
            <meshPhysicalMaterial
              color="#78B4C4"
              roughness={0.08}
              metalness={0.15}
              transmission={0.35}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>
      )}

      {!isRaw && (
        <group position={[-0.2, 0.02, 2.85]}>
          {[0, 0.52, 1.04, 1.56, 2.08].map((z, idx) => (
            <RoundedBox
              key={idx}
              args={[1.4, 0.05, 0.4]}
              radius={0.015}
              position={[0, 0, z]}
              receiveShadow
            >
              <meshStandardMaterial
                color={isWire ? '#0F3D34' : '#D5D2CC'}
                wireframe={isWire}
                roughness={0.75}
              />
            </RoundedBox>
          ))}
        </group>
      )}

      <RoundedBox args={[6.5, 0.24, 3.9]} radius={0.02} position={[0, 0.12, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={slabColor} wireframe={isWire} roughness={0.8} />
      </RoundedBox>
      {isDone && (
        <group position={[-0.2, 0.08, 2.05]}>
          <mesh position={[0, 0.06, -0.05]} receiveShadow>
            <boxGeometry args={[1.55, 0.08, 0.35]} />
            <meshStandardMaterial color="#D8D4CC" />
          </mesh>
          <mesh position={[0, 0.09, 0.12]}>
            <boxGeometry args={[1.48, 0.02, 0.03]} />
            <meshStandardMaterial
              color="#FFE2A8"
              emissive="#FFB347"
              emissiveIntensity={lighting === 'daylight' ? 1.0 : 2.5}
            />
          </mesh>
        </group>
      )}

      {[
        [-2.95, -1.55],
        [-0.8, -1.55],
        [0.85, -1.55],
        [2.95, -1.55],
        [-2.95, 1.48],
        [-0.85, 1.48],
        [0.75, 1.48],
        [2.95, 1.48],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.92, z]} castShadow receiveShadow>
          <boxGeometry args={[0.24, 1.4, 0.24]} />
          <meshStandardMaterial
            color={isRaw ? '#7D7A75' : '#EFEFE9'}
            wireframe={isWire}
            roughness={0.75}
          />
        </mesh>
      ))}

      <mesh position={[0, 0.92, -0.25]} castShadow receiveShadow>
        <boxGeometry args={[5.75, 1.36, 2.78]} />
        <meshStandardMaterial
          color={isRaw ? brickColor : wallColor}
          wireframe={isWire}
          roughness={0.85}
        />
      </mesh>

      {isDone && (
        <>
          <mesh position={[-1.92, 0.9, 1.18]}>
            <boxGeometry args={[1.76, 1.24, 0.05]} />
            <meshPhysicalMaterial
              color="#FFE6B8"
              emissive="#FFB95A"
              emissiveIntensity={warmGlow}
              roughness={0.12}
            />
          </mesh>
          <mesh position={[-1.92, 0.9, 1.21]}>
            <boxGeometry args={[0.04, 1.24, 0.04]} />
            <meshStandardMaterial color={darkFrame} />
          </mesh>

          <mesh position={[1.88, 0.9, 1.18]}>
            <boxGeometry args={[1.8, 1.24, 0.05]} />
            <meshPhysicalMaterial
              color="#FFE6B8"
              emissive="#FFB95A"
              emissiveIntensity={warmGlow}
              roughness={0.12}
            />
          </mesh>
          <mesh position={[1.88, 0.9, 1.21]}>
            <boxGeometry args={[0.04, 1.24, 0.04]} />
            <meshStandardMaterial color={darkFrame} />
          </mesh>

          <mesh position={[-0.2, 0.82, 1.22]} castShadow>
            <boxGeometry args={[0.76, 1.14, 0.08]} />
            <meshStandardMaterial color={woodColor} roughness={0.42} />
          </mesh>
          <mesh position={[0.35, 0.9, 1.2]} castShadow>
            <boxGeometry args={[0.3, 1.24, 0.04]} />
            <meshPhysicalMaterial
              color="#FFE6B8"
              emissive="#FFB95A"
              emissiveIntensity={warmGlow}
            />
          </mesh>
          {[-0.45, 0, 0.45].map((lx, idx) => (
            <mesh key={idx} position={[lx, 1.52, 1.48]}>
              <cylinderGeometry args={[0.04, 0.04, 0.02, 12]} />
              <meshStandardMaterial
                color="#FFF2CC"
                emissive="#FFC166"
                emissiveIntensity={2.0}
              />
            </mesh>
          ))}
        </>
      )}

      <group ref={firstFloorRef}>
        <RoundedBox args={[6.7, 0.22, 4.15]} radius={0.02} position={[0, 1.72, 0.14]} castShadow receiveShadow>
          <meshStandardMaterial color={slabColor} wireframe={isWire} roughness={0.75} />
        </RoundedBox>

        <group position={[-1.82, 2.45, 0.2]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.78, 1.28, 3.28]} />
            <meshStandardMaterial
              color={isRaw ? '#8D8A85' : wallColor}
              wireframe={isWire}
              roughness={0.8}
            />
          </mesh>
          {isDone && (
            <>
              <mesh position={[0, 0, 1.66]}>
                <boxGeometry args={[2.22, 1.04, 0.05]} />
                <meshPhysicalMaterial
                  color="#FFE7BC"
                  emissive="#FFB852"
                  emissiveIntensity={warmGlow}
                  roughness={0.12}
                />
              </mesh>
              <mesh position={[0, 0, 1.69]}>
                <boxGeometry args={[0.04, 1.04, 0.04]} />
                <meshStandardMaterial color={darkFrame} />
              </mesh>
              <mesh position={[0, -0.34, 1.86]}>
                <boxGeometry args={[2.58, 0.44, 0.04]} />
                <meshPhysicalMaterial
                  color="#D2E2DC"
                  transparent
                  opacity={0.45}
                  roughness={0.08}
                  metalness={0.2}
                />
              </mesh>
            </>
          )}
        </group>

        <group position={[1.82, 2.45, 0.2]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.78, 1.28, 3.28]} />
            <meshStandardMaterial
              color={isRaw ? brickColor : wallColor}
              wireframe={isWire}
              roughness={0.8}
            />
          </mesh>
          {isDone && (
            <>
              <mesh position={[0.1, 0, 1.66]}>
                <boxGeometry args={[2.05, 1.04, 0.05]} />
                <meshPhysicalMaterial
                  color="#FFE7BC"
                  emissive="#FFB852"
                  emissiveIntensity={warmGlow}
                  roughness={0.12}
                />
              </mesh>
              {[-1.12, -0.98, -0.84, -0.7, -0.56, -0.42].map((lx, idx) => (
                <mesh key={idx} position={[lx, 0, 1.74]} castShadow>
                  <boxGeometry args={[0.06, 1.24, 0.12]} />
                  <meshStandardMaterial color={woodColor} roughness={0.48} />
                </mesh>
              ))}
              <mesh position={[0, -0.34, 1.86]}>
                <boxGeometry args={[2.58, 0.44, 0.04]} />
                <meshPhysicalMaterial color="#D2E2DC" transparent opacity={0.45} roughness={0.08} />
              </mesh>
            </>
          )}
        </group>

        <mesh position={[0, 2.45, 0.06]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 1.28, 2.82]} />
          <meshStandardMaterial
            color={isRaw ? '#7D7A75' : isDone ? '#FFE7BC' : wallColor}
            emissive={isDone ? '#FFB852' : '#000000'}
            emissiveIntensity={isDone ? warmGlow * 0.85 : 0}
            wireframe={isWire}
            roughness={0.4}
          />
        </mesh>
        {isDone && (
          <group position={[0.2, 2.45, 1.54]}>
            {[-0.24, -0.14, -0.04, 0.06, 0.16].map((lx, idx) => (
              <mesh key={idx} position={[lx, 0, 0]} castShadow>
                <boxGeometry args={[0.045, 1.2, 0.08]} />
                <meshStandardMaterial color={woodColor} roughness={0.48} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      <group ref={secondFloorRef}>
        <RoundedBox args={[6.7, 0.22, 4.1]} radius={0.02} position={[0, 3.2, 0.12]} castShadow receiveShadow>
          <meshStandardMaterial color={slabColor} wireframe={isWire} roughness={0.75} />
        </RoundedBox>

        <mesh position={[0, 3.88, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[5.65, 1.15, 2.7]} />
          <meshStandardMaterial
            color={isRaw ? '#8D8A85' : wallColor}
            wireframe={isWire}
            roughness={0.8}
          />
        </mesh>

        {isDone && (
          <>
            <mesh position={[-1.42, 3.86, 1.26]}>
              <boxGeometry args={[2.15, 0.94, 0.05]} />
              <meshPhysicalMaterial
                color="#FFE7BC"
                emissive="#FFB852"
                emissiveIntensity={warmGlow}
                roughness={0.12}
              />
            </mesh>
            <mesh position={[1.45, 3.86, 1.26]}>
              <boxGeometry args={[2.05, 0.94, 0.05]} />
              <meshPhysicalMaterial
                color="#FFE7BC"
                emissive="#FFB852"
                emissiveIntensity={warmGlow}
                roughness={0.12}
              />
            </mesh>
            <mesh position={[0, 3.5, 1.88]}>
              <boxGeometry args={[6.2, 0.42, 0.04]} />
              <meshPhysicalMaterial color="#D2E2DC" transparent opacity={0.45} roughness={0.08} />
            </mesh>
          </>
        )}
      </group>

      <group ref={roofRef}>
        <RoundedBox args={[6.85, 0.2, 4.15]} radius={0.02} position={[0, 4.56, 0.14]} castShadow receiveShadow>
          <meshStandardMaterial color={slabColor} wireframe={isWire} roughness={0.75} />
        </RoundedBox>

        {!isRaw && (
          <group position={[-2.05, 4.46, 1.56]}>
            {[-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((px, idx) => (
              <mesh key={idx} position={[px, 0, 0]} castShadow>
                <boxGeometry args={[0.07, 0.12, 1.05]} />
                <meshStandardMaterial color={isWire ? '#0F3D34' : darkFrame} wireframe={isWire} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {isDone && (
        <group>
          {[
            [-4.1, 0.55, 2.2, 0.58],
            [-4.5, 0.42, 1.1, 0.44],
            [4.1, 0.55, 2.1, 0.54],
            [4.45, 0.44, 1.0, 0.42],
          ].map(([x, y, z, r], idx) => (
            <mesh key={idx} position={[x, y, z]} castShadow>
              <dodecahedronGeometry args={[r, 1]} />
              <meshStandardMaterial color="#4D7843" roughness={0.9} />
            </mesh>
          ))}

          {[-0.98, 0.55].map((bx, idx) => (
            <group key={idx} position={[bx, 0.2, 3.3]}>
              <mesh>
                <cylinderGeometry args={[0.04, 0.04, 0.38, 10]} />
                <meshStandardMaterial color="#1D2422" />
              </mesh>
              <mesh position={[0, 0.15, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.08, 10]} />
                <meshStandardMaterial
                  color="#FFD88A"
                  emissive="#FFB648"
                  emissiveIntensity={lighting === 'daylight' ? 0.7 : 2.4}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {showHotspots &&
        !exploded &&
        HOTSPOTS.map((hs) => {
          const isOpen = activeHotspot === hs.id;
          return (
            <Html key={hs.id} position={hs.position} center distanceFactor={9}>
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHotspot(isOpen ? null : hs.id);
                  }}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-[11px] font-mono-tech font-bold shadow-lg transition-transform hover:scale-110 cursor-pointer ${
                    isOpen
                      ? 'bg-[#0F3D34] text-[#C8A96A] border-white scale-110'
                      : 'bg-white text-[#0F3D34] border-[#0F3D34]'
                  }`}
                >
                  +
                </button>
                {isOpen && (
                  <div className="mt-2 w-56 rounded-2xl bg-white/98 backdrop-blur-md border border-[#0F3D34]/15 p-3.5 shadow-xl text-left">
                    <div className="text-xs font-bold text-[#0F3D34]">{hs.title}</div>
                    <div className="mt-1 text-[11px] leading-snug text-neutral-600">{hs.spec}</div>
                  </div>
                )}
              </div>
            </Html>
          );
        })}
    </group>
  );
};

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F7F6F1] rounded-3xl">
          <img
            src="/after-villa.jpg"
            alt="Sri Jayam Builders 3D Villa Render"
            className="w-full max-w-xl rounded-2xl shadow-lg mb-4"
          />
          <p className="text-sm text-[#121816] font-medium">
            Interactive 3D view requires WebGL hardware acceleration. Showing high-resolution render.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export const Villa3DExplorer: React.FC = () => {
  const [phase, setPhase] = useState<BuildPhase>('finished');
  const [lighting, setLighting] = useState<LightingMode>('daylight');
  const [exploded, setExploded] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<string | null>('louvers');
  const [orbitResetKey, setOrbitResetKey] = useState(0);

  const canvasBg =
    lighting === 'evening'
      ? 'linear-gradient(180deg, #1F2D2A 0%, #2F433E 65%, #23332F 100%)'
      : lighting === 'golden'
      ? 'linear-gradient(180deg, #F6E9D5 0%, #FAF6EE 55%, #F0ECE3 100%)'
      : 'linear-gradient(180deg, #E6F0E9 0%, #F7F6F1 55%, #EFF3EF 100%)';

  return (
    <section id="villa-3d" className="py-20 sm:py-28 px-4 sm:px-8 bg-[#E6F0E9]/65 text-[#121816] border-b border-[#0F3D34]/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
              Interactive 3D Structural Model
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121816] leading-[1.04]">
              Inspect every floor in 3D.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl">
              Drag to orbit 360°, click <strong className="text-[#0F3D34]">Explode Floors</strong> to
              separate each structural slab in 3D, or switch CAD Wireframe, RCC Structure &amp; Finished Villa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold border transition-all cursor-pointer ${
                exploded
                  ? 'bg-[#0F3D34] text-white border-[#0F3D34] shadow-md'
                  : 'bg-white text-[#0F3D34] border-[#0F3D34]/20 hover:border-[#0F3D34]'
              }`}
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>{exploded ? 'Collapse Floors' : 'Explode Floors'}</span>
            </button>

            <div className="inline-flex items-center gap-1 rounded-full bg-[#F7F6F1] border border-[#0F3D34]/12 p-1">
              {(
                [
                  { id: 'daylight', label: 'Daylight', icon: Sun },
                  { id: 'golden', label: 'Golden', icon: Sunset },
                  { id: 'evening', label: 'Evening', icon: Moon },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLighting(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    lighting === id
                      ? 'bg-[#0F3D34] text-white shadow-sm'
                      : 'text-[#121816]/70 hover:text-[#0F3D34]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="relative w-full h-[440px] sm:h-[600px] rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden border border-[#0F3D34]/12 shadow-[0_24px_70px_rgba(15,61,52,0.08)]"
          style={{ background: canvasBg }}
        >
          <WebGLErrorBoundary>
            <Canvas
              key={orbitResetKey}
              shadows
              dpr={[1, 2]}
              camera={{
                position:
                  typeof window !== 'undefined' && window.innerWidth < 640
                    ? [7.8, 4.6, 10.6]
                    : [6.8, 4.2, 8.2],
                fov: typeof window !== 'undefined' && window.innerWidth < 640 ? 44 : 38,
              }}
            >
              <ambientLight
                intensity={lighting === 'evening' ? 0.45 : lighting === 'golden' ? 0.72 : 0.95}
              />
              <directionalLight
                position={[7, 10, 7]}
                intensity={lighting === 'evening' ? 0.8 : lighting === 'golden' ? 1.5 : 1.75}
                color={
                  lighting === 'golden'
                    ? '#FFD7A8'
                    : lighting === 'evening'
                    ? '#CED9EC'
                    : '#FFFFFF'
                }
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
              />
              <directionalLight position={[-6, 4, -5]} intensity={0.4} color="#E6F0E9" />

              <Suspense fallback={null}>
                <VillaMesh
                  phase={phase}
                  lighting={lighting}
                  exploded={exploded}
                  showHotspots={showHotspots}
                  activeHotspot={activeHotspot}
                  onSelectHotspot={setActiveHotspot}
                />
                <ContactShadows
                  position={[0, -0.01, 0]}
                  opacity={0.32}
                  scale={14}
                  blur={2}
                  far={4}
                />
              </Suspense>

              <OrbitControls
                enablePan={false}
                enableZoom={typeof window !== 'undefined' && window.innerWidth >= 768}
                minDistance={5.2}
                maxDistance={14}
                maxPolarAngle={Math.PI / 2 - 0.06}
                minPolarAngle={0.22}
                autoRotate={phase === 'wireframe'}
                autoRotateSpeed={0.85}
              />
            </Canvas>
          </WebGLErrorBoundary>

          <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/94 backdrop-blur-md border border-[#0F3D34]/12 px-3.5 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-[#0F3D34] shadow-sm">
              Drag to Orbit · Scroll to Zoom
            </span>
          </div>

          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHotspots((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border shadow-sm transition-colors cursor-pointer ${
                showHotspots
                  ? 'bg-white text-[#0F3D34] border-[#0F3D34]/18'
                  : 'bg-white/75 text-neutral-500 border-black/10'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-[#134E43]" />
              <span>Specs {showHotspots ? 'On' : 'Off'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setExploded(false);
                setOrbitResetKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white/94 hover:bg-[#0F3D34] hover:text-white text-[#0F3D34] border border-[#0F3D34]/15 px-3 py-1.5 text-xs font-semibold shadow-sm cursor-pointer transition-colors"
              title="Reset 3D camera"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          <div className="absolute inset-x-3 bottom-3 sm:bottom-6 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl sm:rounded-full bg-white/94 backdrop-blur-xl border border-[#0F3D34]/15 p-1 sm:p-1.5 shadow-xl">
              {(
                [
                  { id: 'wireframe', label: '01 · CAD Plan', icon: Layers },
                  { id: 'structure', label: '02 · RCC Frame', icon: Box },
                  { id: 'finished', label: '03 · Luxury Villa', icon: Sun },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPhase(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                    phase === id
                      ? 'bg-[#0F3D34] text-white shadow-sm'
                      : 'text-[#121816]/75 hover:text-[#0F3D34] hover:bg-[#E6F0E9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
