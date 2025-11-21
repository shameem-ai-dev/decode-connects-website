import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Torus, Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, color, geometry: Geometry, args, speed = 1, distort = 0.3 }) => {
    const mesh = useRef();

    useFrame((state) => {
        if (!mesh.current) return;
        // Gentle mouse following effect
        const { x, y } = state.mouse;
        mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, y * 0.2, 0.05);
        mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, x * 0.2, 0.05);

        // Add some organic movement based on mouse position
        mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, position[0] + x * 2, 0.02);
        mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, position[1] + y * 2, 0.02);
    });

    return (
        <Float speed={speed} rotationIntensity={1} floatIntensity={1}>
            <Geometry args={args} ref={mesh} position={position}>
                <MeshDistortMaterial
                    color={color}
                    speed={2}
                    distort={distort}
                    roughness={0.4}
                    metalness={0.8}
                    transparent
                    opacity={0.6}
                />
            </Geometry>
        </Float>
    );
};

const Background3D = () => {
    return (
        <div className="fixed inset-0 z-[-1] bg-slate-950 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <pointLight position={[-10, -10, -10]} color="#f97316" intensity={2} />

                {/* Floating Shapes distributed in 3D space */}
                <group>
                    {/* Main Orange Sphere - Top Right */}
                    <FloatingShape
                        geometry={Sphere}
                        args={[1.5, 64, 64]}
                        position={[8, 4, -5]}
                        color="#f97316"
                        speed={2}
                    />

                    {/* Pink Icosahedron - Bottom Left */}
                    <FloatingShape
                        geometry={Icosahedron}
                        args={[1.2, 0]}
                        position={[-8, -6, -2]}
                        color="#db2777"
                        speed={1.5}
                        distort={0}
                    />

                    {/* Blue Torus - Top Left */}
                    <FloatingShape
                        geometry={Torus}
                        args={[1, 0.3, 16, 100]}
                        position={[-10, 8, -10]}
                        color="#3b82f6"
                        speed={1}
                        distort={0}
                    />

                    {/* Small accent spheres */}
                    <FloatingShape
                        geometry={Sphere}
                        args={[0.4, 32, 32]}
                        position={[5, -5, 0]}
                        color="#8b5cf6"
                        speed={3}
                    />
                    <FloatingShape
                        geometry={Sphere}
                        args={[0.3, 32, 32]}
                        position={[-4, 2, 5]}
                        color="#10b981"
                        speed={2.5}
                    />
                </group>

                {/* Particle Field for depth */}
                <Stars />
            </Canvas>
        </div>
    );
};

const Stars = () => {
    const ref = useRef();
    const count = 200;
    const [positions] = useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
        }
        return [positions];
    }, [count]);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.x -= 0.0005;
            ref.current.rotation.y -= 0.0005;
            // Subtle reaction to mouse
            ref.current.rotation.x += state.mouse.y * 0.0002;
            ref.current.rotation.y += state.mouse.x * 0.0002;
        }
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.1}
                color="#ffffff"
                transparent
                opacity={0.4}
                sizeAttenuation={true}
            />
        </points>
    );
};

export default Background3D;
