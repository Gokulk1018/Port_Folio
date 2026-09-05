import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, OrbitControls, Environment, Float, Torus } from '@react-three/drei';

const Orb = () => {
  const orbRef = useRef();
  
  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.15;
      orbRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={orbRef} args={[1.6, 64, 64]}>
        <MeshDistortMaterial
          color="#05001a"
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.9}
          roughness={0.2}
          distort={0.15}
          speed={1.5}
          emissive="#2a004f"
          emissiveIntensity={0.2}
        />
      </Sphere>
    </Float>
  );
};

const Rings = () => {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  
  useFrame((state, delta) => {
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.2;
      ring1Ref.current.rotation.y += delta * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.15;
      ring2Ref.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <group>
      <Torus ref={ring1Ref} args={[2.2, 0.008, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={2} toneMapped={false} />
      </Torus>
      <Torus ref={ring2Ref} args={[2.7, 0.008, 16, 100]} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={1.5} toneMapped={false} />
      </Torus>
    </group>
  );
};

const Satellites = () => {
  const groupRef = useRef();
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.4;
      groupRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere args={[0.08, 32, 32]} position={[2.2, 0, 0]}>
        <meshStandardMaterial color="#fff" emissive="#d946ef" emissiveIntensity={3} toneMapped={false} />
      </Sphere>
      <Sphere args={[0.06, 32, 32]} position={[-2.7, 0.5, 0.5]}>
        <meshStandardMaterial color="#fff" emissive="#7c3aed" emissiveIntensity={3} toneMapped={false} />
      </Sphere>
      <Sphere args={[0.05, 32, 32]} position={[0, -2.5, 1.2]}>
        <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={2} toneMapped={false} />
      </Sphere>
    </group>
  );
};

export default function OrbScene() {
  return (
    <div className="w-full h-full relative cursor-move hover:scale-105 transition-transform duration-700">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#7c3aed" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#d946ef" />
        
        <Orb />
        <Rings />
        <Satellites />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
