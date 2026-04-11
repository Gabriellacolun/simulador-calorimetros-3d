import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Sphere } from '@react-three/drei';
import { useControls, Leva } from 'leva';
import * as THREE from 'three';

// 1. Generador del Calorímetro (Los Bloques)
const generateCalorimeterBlocks = () => {
  const blocks = [];
  const radius = 5;
  const lengthSteps = 16; 
  const radialSteps = 24; 

  for (let z = 0; z < lengthSteps; z++) {
    const zPos = (z - lengthSteps / 2) * 1.5; 
    for (let r = 0; r < radialSteps; r++) {
      const angle = (r / radialSteps) * Math.PI * 2;
      const xPos = Math.cos(angle) * radius;
      const yPos = Math.sin(angle) * radius;
      
      blocks.push({
        position: [xPos, yPos, zPos],
        rotation: [0, 0, angle]
      });
    }
  }
  return blocks;
};

// 2. Generador del Campo Magnético (El Solenoide Envolvente)
const generateMagneticField = (intensity) => {
  const lines = [];
  const colors = [];
  const palette = ['#A7C7E7', '#B5EAD7', '#C8B6E2']; // Tonos pastel fríos para el magnetismo

  for (let i = 0; i < 36; i++) {
    const points = [];
    // Recorremos el eje Z a lo largo de todo el tubo
    for (let z = -15; z <= 15; z += 0.2) {
      // El radio es ligeramente mayor a 5 para envolver los calorímetros
      const radius = 7.5 + Math.sin(i) * 0.5 * intensity; 
      points.push(new THREE.Vector3(
        Math.cos(z * 0.3 + i) * radius, 
        Math.sin(z * 0.3 + i) * radius, 
        z
      ));
    }
    lines.push(points);
    colors.push(palette[i % palette.length]); 
  }
  return { lines, colors };
};

// 3. Generador de Eventos (Colisiones)
const generateEvent = (eventType) => {
  const tracks = [];
  const hits = [];
  
  if (eventType === 'Chorro de Alta Energía (Jet)') {
    for (let i = 0; i < 15; i++) {
      const points = [];
      const spreadX = (Math.random() - 0.5) * 2;
      const spreadY = (Math.random() - 0.5) * 2;
      for (let t = 0; t <= 5; t += 0.2) {
        // Curvatura influenciada por el campo magnético
        points.push(new THREE.Vector3(spreadX * t + Math.sin(t)*0.5, spreadY * t, t * 2));
      }
      tracks.push({ points, color: '#FFB7B2' }); 
      hits.push([spreadX * 5, spreadY * 5, 10]); 
    }
  } else if (eventType === 'Par de Muones') {
    const p1 = [], p2 = [];
    for (let t = 0; t <= 6; t += 0.2) {
      p1.push(new THREE.Vector3(t, Math.sin(t)*0.5, t));
      p2.push(new THREE.Vector3(-t, Math.sin(-t)*0.5, -t));
    }
    tracks.push({ points: p1, color: '#F2E3D5' }); 
    tracks.push({ points: p2, color: '#F2E3D5' });
    hits.push([6, Math.sin(6)*0.5, 6]);
    hits.push([-6, Math.sin(-6)*0.5, -6]);
  } else {
    for (let i = 0; i < 12; i++) {
      const points = [];
      const angle = Math.random() * Math.PI * 2;
      const angleZ = Math.random() * Math.PI * 2;
      for (let t = 0; t <= 5; t += 0.2) {
        points.push(new THREE.Vector3(Math.cos(angle)*t, Math.sin(angle)*t, Math.cos(angleZ)*t));
      }
      tracks.push({ points, color: '#C8B6E2' }); 
    }
  }
  
  return { tracks, hits };
};

// Componente Principal de Renderizado
const DetectorScene = ({ tipoEvento, intMagnetica, mostrarBloques, mostrarTrazas, mostrarCampo, opacidadBloques }) => {
  const blocks = useMemo(() => generateCalorimeterBlocks(), []);
  const { lines, colors } = useMemo(() => generateMagneticField(intMagnetica), [intMagnetica]);
  const { tracks, hits } = useMemo(() => generateEvent(tipoEvento), [tipoEvento]);
  const sceneRef = useRef();
  const magRef = useRef();

  // Animaciones independientes
  useFrame((state, delta) => {
    if (sceneRef.current) {
      sceneRef.current.rotation.y += 0.05 * delta;
      sceneRef.current.rotation.x += 0.02 * delta;
    }
    if (magRef.current) {
      magRef.current.rotation.z -= 0.2 * delta; // El campo rota ligeramente
    }
  });

  return (
    <group ref={sceneRef}>
      
      {/* 1. Módulos del Calorímetro */}
      {mostrarBloques && blocks.map((b, i) => (
        <mesh key={`block-${i}`} position={b.position} rotation={b.rotation}>
          <boxGeometry args={[0.8, 1.2, 1.4]} /> 
          <meshStandardMaterial color="#144C5A" roughness={0.7} transparent opacity={opacidadBloques} />
        </mesh>
      ))}

      {/* 2. Líneas de Campo Magnético (NUEVO) */}
      {mostrarCampo && (
        <group ref={magRef}>
          {lines.map((points, index) => (
            <Line key={`mag-${index}`} points={points} color={colors[index]} lineWidth={1.5} transparent opacity={0.4} />
          ))}
        </group>
      )}

      {/* 3. Trazas y Partículas */}
      {mostrarTrazas && tracks.map((track, i) => (
        <Line key={`track-${i}`} points={track.points} color={track.color} lineWidth={3} transparent opacity={0.9} />
      ))}

      {/* 4. Impactos de Energía (Hits) */}
      {mostrarTrazas && hits.map((hit, i) => (
        <Sphere key={`hit-${i}`} position={hit} args={[0.4, 16, 16]}>
          <meshBasicMaterial color="#FF5E00" />
        </Sphere>
      ))}

      {/* 5. Tubo de Haz central */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 30, 16]} />
        <meshStandardMaterial color="#333333" wireframe opacity={0.2} transparent />
      </mesh>
      
    </group>
  );
};

// UI y Controles
export default function App() {
  const controles = useControls('Simulador ATLAS', {
    tipoEvento: { options: ['Chorro de Alta Energía (Jet)', 'Par de Muones', 'Dispersión Radial'], label: 'Colisión' },
    intMagnetica: { value: 1, min: 0.5, max: 2, step: 0.1, label: 'Intensidad B' },
    mostrarBloques: { value: true, label: 'Ver Calorímetro' },
    mostrarCampo: { value: true, label: 'Ver Campo Mag.' },
    mostrarTrazas: { value: true, label: 'Ver Trazas' },
    opacidadBloques: { value: 0.4, min: 0.1, max: 1, step: 0.1, label: 'Opacidad Det.' }
  });

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#0B0C10' }}>
      <Leva collapsed={false} flat theme={{ colors: { accent1: '#144C5A', accent2: '#A7C7E7' } }} />
      
      <Canvas camera={{ position: [20, 15, 20], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 20, 10]} intensity={1.2} />
        <pointLight position={[0, 0, 0]} distance={25} intensity={2} color="#F2E3D5" />
        
        <DetectorScene {...controles} />

        <OrbitControls makeDefault enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}