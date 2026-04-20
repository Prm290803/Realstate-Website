import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, OrbitControls, useGLTF } from '@react-three/drei';
import { motion } from 'framer-motion';
import { projectStats } from '../data/projectContent';

function BuildingModel() {
  const gltf = useGLTF('/models/test.glb');
  const scene = useMemo(() => gltf.scene.clone(), [gltf.scene]);

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.6}>
      <primitive object={scene} scale={1.25} position={[0, -1.1, 0]} />
    </Float>
  );
}

useGLTF.preload('/models/test.glb');

export default function ProjectModelSection() {
  return (
    <section className="bg-[#13161a] px-5 py-20 sm:px-6 md:px-12 md:py-24 lg:px-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-accent-gold">3D Project View</p>
          <h2 className="text-3xl font-light text-white sm:text-4xl md:text-6xl">Present the scheme with a 3D building preview.</h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-gray-400">
            This section uses the existing `glb` model in your project. It gives buyers a quick sense of massing, tower form, and premium presentation without leaving the page.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {projectStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-3xl font-light text-accent-gold">{stat.value}</p>
                <p className="mt-2 text-sm text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(198,168,125,0.22),transparent_45%),linear-gradient(135deg,#0d0f12,#1d2328)]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 text-xs uppercase tracking-[0.3em] text-white/55">
              <span>Interactive Massing</span>
              <span>Drag to rotate</span>
            </div>
            <div className="h-[320px] sm:h-[420px] md:h-[520px]">
              <Canvas camera={{ position: [5.5, 4.5, 6.5], fov: 34 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[4, 8, 6]} intensity={1.6} />
                <Suspense fallback={null}>
                  <BuildingModel />
                  <Environment preset="city" />
                </Suspense>
                <OrbitControls enablePan={false} minDistance={4} maxDistance={9} autoRotate autoRotateSpeed={0.75} />
              </Canvas>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
