import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../utils/animations';

const skills = [
  { name: 'React 19', level: 95 },
  { name: 'Angular', level: 85 },
  { name: 'TypeScript', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'Tailwind CSS', level: 95 },
  { name: 'GSAP', level: 80 },
  { name: 'Framer Motion', level: 85 },
  { name: 'React Three Fiber', level: 75 },
  { name: 'Bootstrap', level: 90 },
  { name: 'Git & GitHub', level: 90 },
  { name: 'API Integration', level: 95 },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-space font-bold text-white mb-4">
            Technical <span className="text-accent">Arsenal</span>
          </motion.h2>
          <motion.p variants={fadeIn} className="text-gray-400 font-inter max-w-2xl mx-auto">
            Tools and technologies I use to bring digital experiences to life.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={fadeIn}
              custom={index % 5}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-panel px-6 py-4 flex flex-col items-center justify-center gap-2 group border-white/5 hover:border-accent/40 cursor-default min-w-[140px]"
            >
              <div className="text-white font-space font-medium group-hover:text-accent transition-colors">
                {skill.name}
              </div>
              
              {/* Subtle skill level indicator */}
              <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className="h-full bg-accent/70"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
