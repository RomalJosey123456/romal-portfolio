import { motion } from 'framer-motion';
import { User, Code2, MonitorPlay, Zap } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/animations';

export const About = () => {
  return (
    <section id="about" className="relative py-24 px-4 min-h-screen flex items-center bg-secondary/50">
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Text Content */}
          <div>
            <motion.div variants={fadeIn} custom={0} className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-accent rounded-full" />
              <h2 className="text-3xl md:text-5xl font-space font-bold text-white">
                About <span className="text-accent">Me</span>
              </h2>
            </motion.div>

            <motion.p variants={fadeIn} custom={1} className="text-gray-400 font-inter text-lg leading-relaxed mb-6">
              I am a passionate <span className="text-white font-medium">Frontend Developer</span> with a strong background in React, Angular, and TypeScript. I specialize in building immersive web experiences, animated user interfaces, and interactive 3D applications.
            </motion.p>
            
            <motion.p variants={fadeIn} custom={2} className="text-gray-400 font-inter text-lg leading-relaxed mb-8">
              My approach combines clean architecture with cutting-edge visual design, utilizing tools like GSAP, Framer Motion, and React Three Fiber to push the boundaries of what's possible on the web.
            </motion.p>

            {/* Highlights Grid */}
            <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Code2, title: 'Clean Code', desc: 'Maintainable architecture' },
                { icon: MonitorPlay, title: 'Immersive UI', desc: 'Smooth animations & 3D' },
                { icon: User, title: 'User Centric', desc: 'Accessible & responsive' },
                { icon: Zap, title: 'Performance', desc: 'Optimized rendering' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  className="glass-panel p-4 flex items-start gap-4 hover:border-accent/50 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-white/5 text-accent group-hover:scale-110 transition-transform">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-space font-semibold mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Visual Element */}
          <motion.div
            variants={fadeIn}
            custom={3}
            className="relative w-full aspect-square max-w-md mx-auto lg:ml-auto flex items-center justify-center"
          >
            {/* Glowing orb background */}
            <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full" />
            
            {/* Glass Card */}
            <div className="relative z-10 glass-panel p-8 w-full h-full flex flex-col justify-center items-center border border-white/10 shadow-2xl backdrop-blur-xl group hover:border-accent/30 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              
              <div className="text-center">
                <div className="text-7xl font-space font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-2">
                  5+
                </div>
                <div className="text-accent text-xl font-medium tracking-wide uppercase">Years of</div>
                <div className="text-gray-400 text-lg">Experience</div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
