import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { Sparkles, Zap, BrainCircuit, CheckCircle2 } from 'lucide-react';

const AnimatedShape = () => {
  return (
    <Float speed={4} rotationIntensity={2} floatIntensity={2}>
      <Sphere args={[1, 100, 200]} scale={2.4}>
        <MeshDistortMaterial
          color="#f97316" // Orange-500
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const FeatureItem = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay }}
    className="mb-6"
  >
    <h4 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
      <Icon className="w-5 h-5 text-orange-500" /> {title}
    </h4>
    <p className="text-slate-400 text-sm leading-relaxed pl-8 border-l-2 border-slate-700 ml-2.5">
      {description}
    </p>
  </motion.div>
);

const CheckItem = ({ text, delay }) => (
  <motion.li
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="flex items-center gap-3 text-slate-300 mb-2"
  >
    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
    {text}
  </motion.li>
);

export default function About() {
  return (
    <section className="relative w-full min-h-screen py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Column: Content */}
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-orange-500/10 text-orange-400 text-sm font-semibold tracking-wider mb-4 border border-orange-500/20">
              ABOUT DECODE CONNECTS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              High-End • Strategic • <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600">Experience-Driven</span>
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Decode Connects is not just a digital agency — it is a <span className="text-white font-semibold">creative intelligence studio</span> engineered to elevate brands into their highest potential. We combine art, strategy, and technology to build experiences that don’t just look good, but move people and scale businesses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-2">What makes us different?</h3>
              <FeatureItem
                icon={Sparkles}
                title="Cinematic Craftsmanship"
                description="We produce visuals that feel like premium film — clean, precise, emotionally powerful."
                delay={0.1}
              />
              <FeatureItem
                icon={Zap}
                title="Strategic Depth"
                description="Every frame, every cut, every word is backed by consumer insight and data-driven intent."
                delay={0.2}
              />
              <FeatureItem
                icon={BrainCircuit}
                title="Brand Experience Thinking"
                description="We don’t create content. We design experiences that shape how people see, feel, and remember your brand."
                delay={0.3}
              />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-2">For brands that want to:</h3>
              <ul className="space-y-2">
                <CheckItem text="Look premium" delay={0.4} />
                <CheckItem text="Stand out, not blend in" delay={0.5} />
                <CheckItem text="Tell a story with emotional gravity" delay={0.6} />
                <CheckItem text="Communicate trust instantly" delay={0.7} />
                <CheckItem text="Grow their digital presence with intention" delay={0.8} />
              </ul>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50"
          >
            <p className="text-slate-300 italic">
              "If you want your brand to feel elite, to communicate with confidence, and to convert with clarity — <span className="text-orange-400 font-bold not-italic">you’re in the right place.</span>"
            </p>
          </motion.div>
        </div>

        {/* Right Column: 3D Animation */}
        <div className="h-[500px] lg:h-[800px] w-full relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/20 z-10 pointer-events-none" />
          <Canvas className="w-full h-full">
            <Suspense fallback={null}>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
              <ambientLight intensity={0.5} />
              <directionalLight position={[3, 2, 1]} intensity={1.5} />
              <pointLight position={[-10, -10, -10]} color="orange" intensity={1} />
              <AnimatedShape />
            </Suspense>
          </Canvas>
        </div>

      </div>
    </section>
  );
}
