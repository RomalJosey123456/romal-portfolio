import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Download, Briefcase } from 'lucide-react';
import * as THREE from 'three';

const FloatingObject = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={2}>
        <MeshDistortMaterial
          color="#00ffcc"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
        />
      </Sphere>
    </Float>
  );
};

export const Hero = () => {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-background">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00ffcc" />
          <pointLight position={[-10, -10, -5]} intensity={1} color="#ffffff" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <FloatingObject />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center h-full px-4 md:px-12 max-w-7xl mx-auto gap-12 md:gap-24">
        {/* Left Side: Avatar & Chip */}
        <div className="flex flex-col items-center gap-8 shrink-0">
          <motion.div
            initial={{ opacity: 0, x: -150, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent via-transparent to-accent/50 rounded-full animate-[spin_8s_linear_infinite] blur-xl" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-white/10 glass-panel p-2 z-10 box-glow group overflow-hidden">
              <img
                src="/romal.jpeg"
                alt="Romal Josey"
                className="w-full h-full object-cover rounded-full group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium tracking-widest uppercase">
              Romal Josey
            </span>
          </motion.div>
        </div>

        {/* Right Side: Text */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-5xl md:text-7xl lg:text-8xl font-space font-bold mb-6 text-glow leading-tight"
          >
            Frontend <br />
            <span className="text-accent">Craftsman</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-lg md:text-xl text-gray-400 font-inter h-[60px]"
          >
            <TypeAnimation
              sequence={[
                'Specializing in React & Angular',
                2000,
                'Building Immersive 3D Web Experiences',
                2000,
                'Creating Smooth Animated Interfaces',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-white/80"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <a href="#projects" className="group relative px-8 py-3 bg-accent text-background font-semibold rounded-full overflow-hidden flex items-center justify-center gap-2 box-glow-hover transition-all">
              <span className="relative z-10">View Projects</span>
              <Briefcase size={18} className="relative z-10 group-hover:rotate-12 transition-transform" />
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </a>
            <a href="/resume.pdf" download className="group px-8 py-3 border border-white/20 hover:border-accent hover:text-accent text-white font-semibold rounded-full flex items-center justify-center gap-2 transition-all">
              <span>Download Resume</span>
              <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
};
