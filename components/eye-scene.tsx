"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Environment } from "@react-three/drei";
import * as THREE from "three";

function EyeSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const irisRef = useRef<THREE.Mesh>(null);
  const pupilRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
    }
    if (irisRef.current) {
      irisRef.current.rotation.z += 0.002;
    }
    if (pupilRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      pupilRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={meshRef}>
      {/* Outer glow */}
      <Sphere args={[2.4, 64, 64]}>
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.05} />
      </Sphere>

      {/* Eye white (sclera) */}
      <Sphere args={[2, 64, 64]}>
        <MeshDistortMaterial
          color="#f8fafc"
          roughness={0.2}
          metalness={0.1}
          distort={0.15}
          speed={2}
        />
      </Sphere>

      {/* Iris */}
      <group position={[0, 0, 1.4]} ref={irisRef}>
        <mesh>
          <circleGeometry args={[0.85, 64]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.3} metalness={0.5} />
        </mesh>
        
        {/* Iris detail rings */}
        <mesh position={[0, 0, 0.01]}>
          <ringGeometry args={[0.3, 0.8, 64]} />
          <meshStandardMaterial color="#2d5a87" roughness={0.4} metalness={0.3} transparent opacity={0.8} />
        </mesh>

        {/* Pupil */}
        <mesh position={[0, 0, 0.02]} ref={pupilRef}>
          <circleGeometry args={[0.35, 64]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={0.8} />
        </mesh>

        {/* Light reflection */}
        <mesh position={[0.2, 0.2, 0.03]}>
          <circleGeometry args={[0.12, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
        </mesh>
        <mesh position={[-0.15, -0.1, 0.03]}>
          <circleGeometry args={[0.06, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function FloatingOrb({ position, color, size, speed }: { position: [number, number, number]; color: string; size: number; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed * 0.7) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <MeshDistortMaterial
        color={color}
        roughness={0.1}
        metalness={0.8}
        distort={0.3}
        speed={3}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

function ParticleField() {
  const count = 50;
  const mesh = useRef<THREE.InstancedMesh>(null);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 10 - 5,
        ],
        scale: Math.random() * 0.08 + 0.02,
        speed: Math.random() * 0.5 + 0.2,
      });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      const time = state.clock.elapsedTime;
      particles.forEach((particle, i) => {
        const matrix = new THREE.Matrix4();
        const position = new THREE.Vector3(
          particle.position[0] + Math.sin(time * particle.speed + i) * 0.5,
          particle.position[1] + Math.cos(time * particle.speed + i) * 0.5,
          particle.position[2]
        );
        matrix.setPosition(position);
        matrix.scale(new THREE.Vector3(particle.scale, particle.scale, particle.scale));
        mesh.current!.setMatrixAt(i, matrix);
      });
      mesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} />
    </instancedMesh>
  );
}

export function EyeScene() {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.3} color="#60a5fa" />
        <pointLight position={[0, 5, 5]} intensity={0.5} color="#22d3ee" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <EyeSphere />
        </Float>

        <FloatingOrb position={[-4, 2, -3]} color="#22d3ee" size={0.4} speed={0.8} />
        <FloatingOrb position={[4, -2, -4]} color="#3b82f6" size={0.3} speed={1.2} />
        <FloatingOrb position={[-3, -3, -2]} color="#8b5cf6" size={0.25} speed={1} />
        <FloatingOrb position={[3, 3, -3]} color="#10b981" size={0.35} speed={0.9} />

        <ParticleField />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
