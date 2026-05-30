import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { Loader } from './components/Loader';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Interactive3D } from './sections/Interactive3D';
import { Contact } from './sections/Contact';

function App() {
  const [loading, setLoading] = useState(true);
  
  // Initialize Lenis smooth scroll
  useSmoothScroll();

  return (
    <>
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative w-full overflow-hidden bg-background">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Interactive3D />
            <Contact />
          </main>
        </div>
      )}
    </>
  );
}

export default App;
