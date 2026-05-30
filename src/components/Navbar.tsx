import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section highlighting
      const sections = navItems.map(item => item.name.toLowerCase());
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const offsetTop = top + window.scrollY;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + bottom) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex justify-center py-6 transition-all duration-300',
        scrolled ? 'py-4' : 'py-6'
      )}
    >
      <div className={cn(
        'flex items-center gap-1 px-4 py-2 rounded-full transition-all duration-300',
        scrolled ? 'glass-panel shadow-lg' : 'bg-transparent'
      )}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => handleClick(e, item.href)}
            className="relative px-4 py-2 text-sm font-medium transition-colors"
          >
            <span className={cn(
              "relative z-10",
              activeSection === item.name.toLowerCase() ? "text-background" : "text-text hover:text-accent"
            )}>
              {item.name}
            </span>
            {activeSection === item.name.toLowerCase() && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-accent rounded-full box-glow"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </a>
        ))}
      </div>
    </motion.nav>
  );
};
