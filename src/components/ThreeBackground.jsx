import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShapes = () => {
    const group = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        // Gentle parallax/rotation based on mouse position could go here, 
        // but for now we'll do a slow continuous rotation + float
        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, Math.cos(t / 2) / 10 + 0.25, 0.1);
        group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, Math.sin(t / 4) / 10, 0.1);
        group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, Math.sin(t / 4) / 20, 0.1);
        group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, (-2 + Math.sin(t)) / 3, 0.1);
    });

    return (
        <group ref={group}>
            {/* Metallic Torus */}
            <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
                <mesh position={[2, 1, -2]} rotation={[0, 0, Math.PI / 4]}>
                    <torusGeometry args={[1, 0.3, 16, 100]} />
                    <meshStandardMaterial
                        color="#333"
                        roughness={0.1}
                        metalness={1}
                    />
                </mesh>
            </Float>

            {/* Glossy Orange Sphere */}
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <mesh position={[-2, -1, -1]}>
                    <sphereGeometry args={[0.8, 32, 32]} />
                    <meshPhysicalMaterial
                        color="#ff6b00"
                        roughness={0}
                        metalness={0.2}
                        clearcoat={1}
                        clearcoatRoughness={0}
                    />
                </mesh>
            </Float>

            {/* Dark Charcoal Sphere */}
            <Float speed={1} rotationIntensity={2} floatIntensity={1}>
                <mesh position={[3, -2, -3]}>
                    <sphereGeometry args={[1.2, 32, 32]} />
                    <meshStandardMaterial
                        color="#1a1a1a"
                        roughness={0.2}
                        metalness={0.8}
                    />
                </mesh>
            </Float>

            {/* Small floating particles */}
            {Array.from({ length: 10 }).map((_, i) => (
                <Float key={i} speed={1 + Math.random()} rotationIntensity={2} floatIntensity={2}>
                    <mesh position={[
                        (Math.random() - 0.5) * 10,
                        (Math.random() - 0.5) * 10,
                        (Math.random() - 0.5) * 5 - 2
                    ]}>
                        <sphereGeometry args={[0.1, 16, 16]} />
                        <meshStandardMaterial color="#ffaa00" emissive="#ff4400" emissiveIntensity={0.5} />
                    </mesh>
                </Float>
            ))}
        </group>
    );
};

const CenterLens = () => {
    return (
        <group position={[0, 0, 0]}>
            {/* Outer Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.5, 0.05, 16, 100]} />
                <meshStandardMaterial color="#444" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Inner Glass Element */}
            <mesh>
                <sphereGeometry args={[1, 32, 32]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    transmission={0.9}
                    opacity={1}
                    metalness={0}
                    roughness={0}
                    ior={1.5}
                    thickness={2}
                    specularIntensity={1}
                    envMapIntensity={1}
                />
            </mesh>

            {/* Inner Core */}
            <mesh scale={0.5}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial color="#ff6b00" emissive="#ff4400" emissiveIntensity={0.2} />
            </mesh>
        </group>
    );
};

const ThreeBackground = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-slate-900">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

                <color attach="background" args={['#0f172a']} />

                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff6b00" />

                <FloatingShapes />
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <CenterLens />
                </Float>

                <Environment preset="city" />
                <ContactShadows resolution={512} scale={20} blur={2} opacity={0.5} far={10} color="#000000" />
            </Canvas>
        </div>
    );
};

export default ThreeBackground;
