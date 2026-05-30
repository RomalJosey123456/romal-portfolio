import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { fadeIn, staggerContainer } from '../utils/animations';

const InteractiveShape = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.5}>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshDistortMaterial
          color="#00ffcc"
          attach="material"
          distort={0.2}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
        />
      </mesh>
    </Float>
  );
};
export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          {/* Contact Info */}
          <div>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-6xl font-space font-bold text-white mb-6">
              Let's Build Something <span className="text-accent">Amazing</span> Together
            </motion.h2>
            <motion.p variants={fadeIn} className="text-gray-400 font-inter text-lg mb-12 max-w-md">
              Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: 'romaljosey97@gmail.com', href: 'mailto:romaljosey97@gmail.com' },
                { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/Romal', href: 'https://linkedin.com/in/Romal' },
                { icon: FaGithub, label: 'GitHub', value: 'github.com/Romal', href: 'https://github.com/Romal' },
                { icon: MessageCircle, label: 'WhatsApp', value: '+91 9037157731', href: 'https://wa.me/919037157731' },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeIn}
                  className="flex items-center gap-4 group w-fit"
                >
                  <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white group-hover:text-accent group-hover:border-accent/50 transition-all duration-300">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium mb-1">{item.label}</div>
                    <div className="text-white font-space font-semibold group-hover:text-accent transition-colors">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* 3D Animation (Replacing Form) */}
          <motion.div variants={fadeIn} className="relative w-full h-[400px] md:h-[500px] glass-panel rounded-3xl overflow-hidden flex items-center justify-center border border-white/5">
            <div className="absolute inset-0 z-0">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00ffcc" />
                <pointLight position={[-10, -10, -5]} intensity={1} color="#ffffff" />
                <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
                <InteractiveShape />
              </Canvas>
            </div>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full z-10 pointer-events-none">
              <p className="text-white/30 text-xs tracking-[0.3em] uppercase font-space font-medium">
                Interactive WebGL Experience
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-32 text-center text-gray-500 text-sm font-inter relative z-10 border-t border-white/5 pt-8">
        <p>© {new Date().getFullYear()} Romal Josey. All rights reserved.</p>
        <p className="mt-2">Designed & Built with React, Tailwind CSS & Framer Motion</p>
      </div>
    </section>
  );
};
