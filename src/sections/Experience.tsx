import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const experiences = [
  {
    company: 'Senscript Technologies',
    role: 'Frontend Developer',
    period: 'Jul 2025 - Present',
    description: 'Developed and maintained multiple company websites including Cloudvice and Senscript using React 19+ with Vite. Worked on 3DIVX, developing interactive frontend features using React and React Three Fiber. Led the frontend team by mentoring junior developers.',
  },
  {
    company: 'Daiviksoft Technologies Pvt Ltd',
    role: 'Frontend Developer',
    period: 'Jul 2023 - Jul 2025',
    description: 'Implemented advanced React state management for scalable applications. Integrated RESTful APIs to improve responsiveness. Built visually engaging interfaces using HTML, CSS, and TypeScript with cross-browser compatibility.',
  },
  {
    company: 'Akira Software Solutions',
    role: 'Frontend Developer',
    period: 'Dec 2022 - July 2023',
    description: 'Integrated APIs into Angular applications to enhance data flow. Developed reusable UI components using Angular libraries to ensure design consistency. Created responsive interfaces with modern CSS frameworks.',
  },
  {
    company: 'Indbytes Technologies Private Limited',
    role: 'Frontend Developer',
    period: 'Feb 2022 - Nov 2022',
    description: 'Integrated REST APIs into Angular applications. Built reusable Angular UI components to maintain design consistency and accelerate development. Developed responsive web layouts using modern CSS frameworks.',
  },
  {
    company: 'Auzzio Innovations Pvt.ltd',
    role: 'Frontend Developer',
    period: 'Mar 2021 - Feb 2022',
    description: 'Developed reusable UI components and responsive layouts using Angular and modern CSS frameworks. Implemented Angular services and custom directives to build dynamic, scalable web applications.',
  },
];

export const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%']);

  return (
    <section id="experience" className="py-24 px-4 bg-secondary/30 relative">
      <div className="max-w-4xl mx-auto" ref={containerRef}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-space font-bold text-white mb-4">
            Professional <span className="text-accent">Journey</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
          <motion.div 
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-accent -translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-background border-2 border-accent rounded-full -translate-x-1/2 z-10 box-glow" />

                {/* Content Card */}
                <div className={`w-full md:w-[45%] pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}>
                  <div className="glass-panel p-6 hover:border-accent/30 transition-colors group">
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-3">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-space font-bold text-white mb-1 group-hover:text-accent transition-colors">
                      {exp.role}
                    </h3>
                    <h4 className="text-gray-400 font-medium mb-4">{exp.company}</h4>
                    <p className="text-sm text-gray-500 font-inter leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
