"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function CubeGrid() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  // 20x20 grid = 400 cubes
  const gridSize = 20;
  const count = gridSize * gridSize;
  const spacing = 1.2; // The gap between cubes

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    let i = 0;
    const time = state.clock.getElapsedTime();

    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        // Center the grid
        const posX = (x - gridSize / 2) * spacing;
        const posZ = (z - gridSize / 2) * spacing;

        // Calculate distance from center for the wave ripple effect
        const distance = Math.sqrt(posX * posX + posZ * posZ);
        
        // The wave equation (moves over time)
        const posY = Math.sin(distance - time * 2) * 1.5;

        dummy.position.set(posX, posY, posZ);
        dummy.updateMatrix();
        
        // Apply to our instanced mesh
        meshRef.current!.setMatrixAt(i, dummy.matrix);
        i++;
      }
    }
    meshRef.current!.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      {/* The shape of each cube (0.8 leaves a gap since spacing is 1.2) */}
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      {/* The material: Terracotta color with some shine */}
      <meshStandardMaterial color="#c56a4e" roughness={0.3} metalness={0.1} />
    </instancedMesh>
  );
}

export default function WaveCubes() {
  return (
    // The wrapper fills the screen and sits behind the text
    <div className="absolute inset-0 -z-10 bg-[#f7f5f0] overflow-hidden">
      <Canvas camera={{ position: [0, 12, 15], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} />
        <CubeGrid />
      </Canvas>
      
      {/* A gradient overlay to fade the edges so the text remains readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f7f5f0]/80 via-transparent to-[#f7f5f0] pointer-events-none" />
    </div>
  );
      }
