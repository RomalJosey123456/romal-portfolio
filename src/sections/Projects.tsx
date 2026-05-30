import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../utils/animations';

const projects = [
  {
    title: 'ReachAMY',
    description: 'Explore opportunities in volunteering for nonprofit organizations. Connect with impactful causes and make a difference through meaningful work.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    link: 'https://www.reachamy.com/',
    github: '#',
    image: 'bg-gradient-to-br from-indigo-900/40 to-purple-900/40'
  },
  {
    title: 'Cloudvice',
    description: 'Advancing Innovation with Artificial Intelligence. High-performance platform designed for cutting-edge AI solutions and intelligent automation.',
    tech: ['React 19', 'Framer Motion', 'Node.js', 'AI Integration'],
    link: 'https://www.cloudvice.com/',
    github: '#',
    image: 'bg-gradient-to-br from-blue-900/40 to-cyan-900/40'
  },
  {
    title: '3D Insight Pro (3DIVX)',
    description: 'Premium Product Visualization platform built with React Three Fiber, allowing users to interact with high-fidelity 3D models in real-time.',
    tech: ['React', 'React Three Fiber', 'Three.js', 'Tailwind CSS'],
    link: 'https://3divx.com/',
    github: '#',
    image: 'bg-gradient-to-br from-emerald-900/40 to-teal-900/40'
  },
  {
    title: 'Senscript AI',
    description: 'Cutting-edge AI, Robotics, and Enterprise solutions designed to transform businesses through innovation, automation, and intelligent technology.',
    tech: ['React', 'Cloud', 'Robotics UI', 'Enterprise'],
    link: 'https://www.senscript.ai/',
    github: '#',
    image: 'bg-gradient-to-br from-orange-900/40 to-red-900/40'
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-space font-bold text-white mb-4">
            Featured <span className="text-accent">Projects</span>
          </motion.h2>
          <motion.div variants={fadeIn} className="w-24 h-1 bg-accent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden glass-panel border-white/5 hover:border-accent/30 transition-all duration-500"
            >
              {/* Abstract Placeholder Image */}
              <div className={`w-full h-64 ${project.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent/20 rounded-full blur-[50px] group-hover:bg-accent/40 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent" />
              </div>

              <div className="p-8 relative z-10 -mt-12">
                <h3 className="text-2xl font-space font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-inter mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
